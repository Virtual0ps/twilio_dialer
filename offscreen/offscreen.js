"use strict";

console.log("offscreen loaded");

let device;
let call_connection;
let syncClient;
let twilioDevice;
let outgoingParams;
setInterval(() => {
  chrome.runtime.sendMessage({ action: "keepalive", time: Date.now() });
}, 25000);

chrome.runtime.sendMessage({ action: "get_token_and_license" });

chrome.runtime.onMessage.addListener(function (request, sender) {
  // console.log("request", request);
  switch (request.message) {
      case "keepaliveoff":
        console.log(`keep alive offscrean ${request.time}`);
        break;
    case "token_response":
      console.log(request);
      localStorage["token"] = request.token;
      localStorage["from_number"] = request.number;
      localStorage["twiliocallislicensed"] = request.twiliocallislicensed;
      initialiseTwilio();
      break;
    case "play_audio":
      var audio = new Audio(chrome.runtime.getURL("chin-up.mp3"));
      audio.play();
      break;
    case 'takeCall':
      if (call_connection) {
        call_connection.accept();
        // acceptCall()
      } else {
        console.error("No active call connection to accept");
      }
      break;

    case "reject_call":
      if (call_connection) {
        call_connection.reject();
      } else {
        console.error("No active call connection to reject");
      }
      break;

    case "disconnect_all":
      // In SDK 2.x, we need to disconnect individual calls
      // There's no global disconnectAll method
      if (call_connection) {
        call_connection.disconnect();
      }
      // If you need to disconnect all calls, you'd need to track them in an array
      // and disconnect each one individually
      if (twilioDevice) {
        // Get all active calls and disconnect them
        const activeCalls = twilioDevice.calls;
        if (activeCalls && activeCalls.size > 0) {
          activeCalls.forEach(call => {
            call.disconnect();
          });
        }
      }
      break;

    case 'make_call':
      console.log("make_call");
      call(request.data);
      break;

    case "mute_call":
      if (call_connection) {
        call_connection.mute(true);
      } else {
        console.error("No active call connection to mute");
      }
      break;

    case "unmute_call":
      if (call_connection) {
        call_connection.mute(false);
      } else {
        console.error("No active call connection to unmute");
      }
      break;

    case "isMuted":
      if (call_connection) {
        if (call_connection.isMuted()) {
          chrome.runtime.sendMessage({action: "muted_true"});
        } else {
          chrome.runtime.sendMessage({action: "muted_false"});
        }
      } else {
        console.error("No active call connection to check mute status");
        // Send a default response or error state
        chrome.runtime.sendMessage({action: "muted_false"});
      }
      break;
    case "send_Digits":
      if (call_connection != undefined && call_connection._status == "open") {
        call_connection.sendDigits(request.num);
      }
      break;
    case "update_number":
      window.location.href =
        "http://localhost:3000/dialer/for_chrome.php?token=" +
        encodeURIComponent(request.dialer_token);
      localStorage["from_number"] = request.number;
      break;
    case "create_syncClient":
      create_syncClient(
        request.twilio_access_token,
        request.identity,
        request.usr_email,
        request.Person_name
      );
      break;
    case "addSyncMap":
      addSyncMap(request.client_name, request.enterprise_status);
      break;
    case "get_enterprise_status":
      get_enterprise_status();
      break;
    default:
      break;
  }
});

function updatestatus() {
  get_enterprise_status();
}

function create_syncClient(
  twilio_access_token,
  identity,
  usr_email,
  Person_name
) {
  syncClient = new Twilio.Sync.Client(twilio_access_token);
  syncClient.map("auto_dialer_status").then(function (map) {
    map.on("itemUpdated", updatestatus);
  });
  syncClient.map("auto_dialer_status").then(function (map) {
    map.on("itemAdded", updatestatus);
  });
  enterprise_status = {
    status: "online",
    timestamp: new Date().getTime(),
    client_name: identity,
    email_address: usr_email,
    Name: Person_name,
  };
  addSyncMap(Person_name, enterprise_status);
}

function addSyncMap(client_name, enterprise_status) {
  if (syncClient.connectionState == "connected") {
    syncClient.map("auto_dialer_status").then(function (map) {
      map
        .set(client_name, enterprise_status)
        .then(function (item) {
          // console.log('Added: ', item.key);
        })
        .catch(function (err) {
          console.error(err);
        });
    });
  }
}

function get_enterprise_status() {
  syncClient.map("auto_dialer_status").then(function (map) {
    map.getItems().then(function (page) {
      chrome.runtime.sendMessage({
        action: "update_enterprise_status",
        data: { page_items: page },
      });
    });
  });
}

async function initialiseTwilio() {
  console.log("initialising Twilio device.", localStorage.hasOwnProperty("token"));
  
  if (!localStorage.hasOwnProperty("token")) {
    console.error("No token found in localStorage");
    return;
  }

  try {
    // Import Twilio Device (assumes SDK is loaded via script tag)
    const { Device } = Twilio;
    
    // Create device instance with token
    twilioDevice = new Device(localStorage.token, {
      // Optional configuration options
      logLevel: 1, // Set log level (0=off, 1=errors, 2=warnings, 3=info, 4=debug)
      codecPreferences: ['opus', 'pcmu'], // Audio codec preferences
    });

    // Remove any existing listeners before adding new ones
    twilioDevice.removeAllListeners();

    // Set up event listeners
    twilioDevice.on('registered', function() {
      console.log("twilio_device_ready_state");
      chrome.runtime.sendMessage({action: "twilio_device_ready_state"});
    });

    twilioDevice.on('error', function(error) {
      console.log("twilio_device_error_state", error);
      chrome.runtime.sendMessage({action: "twilio_device_error_state", data: {error: error}});
    });

    twilioDevice.on('incoming', function(call) {
      call_connection = call;
      console.log("twilio_device_incoming_state");
      chrome.runtime.sendMessage({action: "twilio_device_incoming_state", data: {conn: call}});
      
      // Set up call event listeners
      setupCallListeners(call);
    });

    twilioDevice.on('unregistered', function() {
      console.log("twilio_device_offline_state");
      chrome.runtime.sendMessage({action: "twilio_device_offline_state", data: {device: twilioDevice}});
    });

    // Register the device
    await twilioDevice.register();
    console.log("Twilio device registered successfully");

  } catch (error) {
    console.error("Failed to initialize Twilio device:", error);
    chrome.runtime.sendMessage({action: "twilio_device_error_state", data: {error: error}});
  }
}

function setupCallListeners(call) {
  // The 'accept' event fires when call.accept() is called
  // But we want to know when the call is actually connected
  call.on('connect', function() {
    console.log("twilio_device_connect_state");
    chrome.runtime.sendMessage({action: "twilio_device_connect_state", data: {conn: call, message: outgoingParams}});
  });

  call.on('disconnect', function() {
    console.log("twilio_device_disconnect_state");
    chrome.runtime.sendMessage({action: "twilio_device_disconnect_state", data: {conn: call, message: outgoingParams}});
    call_connection = null;
    outgoingParams = null;
  });

  call.on('cancel', function() {
    console.log("twilio_device_cancel_state");
    chrome.runtime.sendMessage({action: "twilio_device_cancel_state", data: {conn: call, message: outgoingParams}});
    call_connection = null;
    outgoingParams = null;
  });

  call.on('reject', function() {
    console.log("twilio_device_reject_state");
    chrome.runtime.sendMessage({action: "twilio_device_reject_state", data: {conn: call, message: outgoingParams}});
    call_connection = null;
    outgoingParams = null;
  });

  // Optional: Listen for when accept is called (before connection is established)
  call.on('accept', function() {
    console.log("Call accept initiated", outgoingParams);
    chrome.runtime.sendMessage({action: "twilio_device_connect_state", data: {conn: call, message: outgoingParams}});
    // You can add additional logic here if needed
  });

  // Optional: Listen for errors
  call.on('error', function(error) {
    console.error("Call error:", error);
    chrome.runtime.sendMessage({action: "twilio_device_error_state", data: {error: error}});
  });
}

async function call(params) {
  if (!twilioDevice) {
    console.error("Twilio device not initialized");
    return;
  }

  try {
    // Make outgoing call
    const outgoingCall = await twilioDevice.connect({"params": params});
    call_connection = outgoingCall;
    outgoingParams = params;
    
    // Set up call event listeners for outgoing call
    console.log("Outgoing call initiated with params:", outgoingParams);
    setupCallListeners(outgoingCall);
    
    return outgoingCall;
  } catch (error) {
    console.error("Failed to make call:", error);
    chrome.runtime.sendMessage({action: "twilio_device_error_state", data: {error: error}});
  }
}

// Additional helper functions for SDK 2.x
function hangupCall() {
  if (call_connection) {
    call_connection.disconnect();
    chrome.runtime.sendMessage({action: "twilio_device_reject_state", data: {conn: call}});
  }
}

function acceptCall() {
  if (call_connection) {
    call_connection.accept();
    chrome.runtime.sendMessage({action: "twilio_device_connect_state", data: {conn: call_connection}});
  }
}

function rejectCall() {
  if (call_connection) {
    call_connection.reject();
    chrome.runtime.sendMessage({action: "twilio_device_disconnect_state", data: {conn: call_connection, message: outgoingParams}});
  }
}

function muteCall(shouldMute = true) {
  if (call_connection) {
    call_connection.mute(shouldMute);
  }
}

function getCallStatus() {
  if (call_connection) {
    return call_connection.status();
  }
  return null;
}

// Clean up function
function destroyTwilioDevice() {
  if (twilioDevice) {
    twilioDevice.destroy();
    twilioDevice = null;
    call_connection = null;
    outgoingParams = null;
  }
}