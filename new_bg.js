// start service worker on chrome start up

chrome.runtime.onStartup.addListener(() => {
  console.log(`onStartup()`);
});

// load offscreen documnet

const existingContexts = chrome.runtime.getContexts({
  contextTypes: ["OFFSCREEN_DOCUMENT"],
});
if (!existingContexts.length) {
  chrome.offscreen.createDocument({
    url: "./offscreen/offscreen.html",
    reasons: ["AUDIO_PLAYBACK", "USER_MEDIA", "WEB_RTC"],
    justification: "Make WebRTC Calls",
  });
}
// end load

// Open welcome page and ask for user media permissions
// after installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason.search(/install/g) === -1) {
    return;
  }
  chrome.tabs.create({
    url: "welcome/welcome.html",
    active: true,
  });
});

// end welcome

chrome.runtime.onInstalled.addListener(function () {
  chrome.storage.sync.set({ color: "#3aa757" }, function () {
    console.log("The color is green.");
  });
});
/*************************************************************Know which extension********************************************************************/
var base_url = "http://localhost:3000/Twilio_Dialer/server/";

 if (extension == "Twilio Dialer") {
  console.log("Twilio auto dialer back ground page reloaded.");
  chrome.storage.local.set({ extension_type: "Twilio_dialer" }, function () {
    // console.log('Value is set to ' + value);
  });
} else {
  chrome.storage.local.set({ extension_type: "Twilio_dialer" });
  console.log("Defaulting to Twilio auto dialer (unknown extension id).");

  if(localStorage.hasOwnProperty("app_sid")){

 }
  localStorage[""] = "sub_acc_user";
}
/**********************************************************Assign variables ***************************************************************************/

var app_sid = "ACe76a1ece3c76c8a3a4bfa2032466f9a5"
var token = "fd06d6886faf42efc4de3efb4a3b5172"
var dial_num = "+18158932150"
var  temp_client = "",
  temp_api_key_1 = "",
  temp_agile_domain = "",
  temp_api_key_2_usr = "",
  temp_api_key_2_key = "",
  temp_api_key_3 = "",
  temp_zoho_usr = "",
  temp_zoho_pwd = "",
  temp_callback_url = "",
  temp_domain_url = "",
  temp_notes_url = "",
  temp_zoho_protocol = "",
  temp_zoho_org_id = "",
  temp_dynamic_domain_name = "",
  temp_dynamic_app_id = "",
  temp_sugar_uname = "",
  temp_sugar_psw = "",
  temp_sugar_domain_name = "",
  temp_freshsales_domain_name = "",
  temp_api_key_8 = "",
  temp_podio_app_id = "",
  temp_zendesk_name = "",
  temp_zendesk_email = "",
  temp_zendesk_password = "",
  temp_activate_code = "OfO7j",
  temp_followupboss_domain = "",
  temp_api_key_11 = "",
  temp_pipedrive_domain = "",
  temp_api_key_12 = "",
  temp_monday_domain = "",
  temp_api_key_13 = "";
var connection;
var grant_token;
var times = 300;
var flashtype = "Call";
var state = "";
var token = "";
var Last_call_number = "";
var numbers_array = [];
var Incall = [];
var current_page = "ready";
var auto_call = "unpaused";
var update_template = "";
var timstmp;
var avl_numbers;
var num;
var reniew_license = "go_reniew";
var call_log_var = "";
var sms_log_var = "";
var sms_get = false;
var chrome_token;
var connected = false;
var recent_hit = false;
var incoming_number = "";
var incoming_name = "";
var outgoing_number = "";
var outgoing_name = "";
var avl_num_list = "";
var token_requested = false;
var call_hit_url = "";
var insufficient = false;
var client_online = false;
var latest_record_url = "";
var back = "";
var twilio_number = "";
var avl_cli_list = "";
var avl_twilio_numbers = [];
var var_warm_list = "";
var get_dial_num_url = "";
var auto_dial_loop_url = "stop";
var set_dial_loop_url;
var call_flash_message;
var call_flash_interval;
var is_timer_running;

chrome.storage.local.get(["registered", "state"], function (result) {
  if (
    (result.registered == true || result.registered == "true") &&
    result.registered == "true"
  ) {
    state = "ready";
  
  }
});
var conf_name = "";
chrome.storage.local.get(["last_check_sms_timestamp"], function (result) {
  var check_timestamp = result.last_check_sms_timestamp;
});
var syncClient;
chrome.storage.local.get(["Person_name"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ Person_name: "" });
  }
});
chrome.storage.local.get(["new_msg_nums"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ new_msg_nums: "" });
  }
});
chrome.storage.local.get(["voicemails_num"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ voicemails_num: 0 });
  }
});
chrome.storage.local.get(["Customer_status"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ Customer_status: "None" });
  }
});


var seconds = 0;
var minutes = 0;
var hours = 0;
var help_state = "";
var back_from_cid = "";
var zoho_client_id = "1000.R0KSONSERUZT96599IVJ612DSVCUX8";
var state_inside = "";
// chrome.alarms.create({ delayInMinutes: 3 });

// chrome.alarms.onAlarm.addListener(() => {
//   chrome.action.setIcon({
//     path: getRandomIconPath(),
//   });
// });
/*setTimeout(function(){
if(localStorage["crm_type"] == '7'){
  get_sugar_access_token();
}
},localStorage["expire_in"]); */
chrome.storage.local.get(["verified_number"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ verified_number: "false" });
  } else {
    hide_view("enable_msg_btn");
    hide_view("enable_sms");
    show_view("disable_sms");
    hide_view("enable_vm_btn");
    hide_view("enable_vm");
    show_view("disable_vm");
  }
});
chrome.storage.local.get(["change_inbound_number"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ change_inbound_number: "true" });
});
chrome.storage.local.get(["cid"], function (result) {
  if (Object.keys(result).length == 0) {
    chrome.storage.local.set({ cid: "false" });
  }
});
chrome.storage.local.get(["hit_on_ring"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ hit_on_ring: "false" });
});
chrome.storage.local.get(["enable_msg"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ enable_msg: "false" });
});
chrome.storage.local.get(["alert_sms"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ alert_sms: "false" });
});
chrome.storage.local.get(["alert_vm"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ alert_vm: "false" });
});
chrome.storage.local.get(["enable_vm"], function (result) {
  if (Object.keys(result).length == 0)
    chrome.storage.local.set({ enable_vm: "false" });
});

/**********************************************************Assign url to variables ***************************************************************************/

var call_log_url = base_url + "get_call_log.php";
var sms_log_url = base_url + "get_sms_log.php";
var get_single_msg = base_url + "get_single_msg.php";
var get_vm_list = base_url + "get_vm_list.php";
var trash_vm = base_url + "delete_vm.php";
var send_msg_url = base_url + "send_msg.php";
var token_url = base_url + "chrom_ext_token.php";
var update_contact_url = base_url + "update_contact.php";
var get_numbers = base_url + "get_available_twilio_numbers.php";
var set_url = base_url + "set_voice_url.php";
var help_url = "http://localhost:3000/twilioid/TwilioCall_help/help.php";
var expiry_url = base_url + "extensionexpired.php";
var update_user_action_url = base_url + "user_actions.php";
var fetch_last_voice_mail_record =
  base_url + "get_latest_voice_mail_record.php";
var play_voice_mail = base_url + "change_child_call_url.php";
var send_feedback = "http://localhost:3000/api/feedback-handler";
var get_zoho_access_token_url = base_url + "get_access_token.php";
var get_podio_access_token_url = base_url + "podio_access_token.php";
var get_hubspot_access_token_url = base_url + "hubspot_access_token.php";
var get_dynamic_access_token_url = base_url + "dynamic_crm_api.php";
var get_salesforce_access_token_url = base_url + "salesforce_oauth.php";
var get_lience_from_db = base_url + "license/checkLicenseExpiry_inDB.php";
var get_user_details = base_url + "license/get_sid_token.php";
var get_test_license = base_url + "license/check_test_code_license.php";
// var uninstall_url = base_url + "Sorry_page.php";
var uninstall_url = "http://localhost:3000/feedback";
var track_id = base_url + "track_ip.php";
var logText = "Loading..";
var save_credential = base_url + "license/save_code.php";
var get_token_url = base_url + "license/get_token.php";
var video_url = base_url + "youtube_video.php";
var freshsales_crm_write_notes_url =
  base_url + "freshsales_write_crm_notes.php";
var save_crm_to_database_url = base_url + "save_crm_to_database.php";
var show_agent_settings = base_url + "license/show_agent_settings.php";
var set_twilio_sms_url = base_url + "set_sms_url.php";
var record_set_url = base_url + "record_set.php";
var privacy_policy = base_url + "privacy_policy.php";
var check_already_exist_url = base_url + "check_already_exist.php";
var warm_call_transfer_url = base_url + "call_transfer_warm.php";
var blind_call_transfer_url = base_url + "call_transfer.php";
var add_conf_url = base_url + "add_conf.php";
var hangup_trans_call_url = base_url + "hangup_trans_call.php";
var live_support_email = base_url + "live_support_email.php";
var reg_subaccount =
  base_url + "subacc_dialer/data_request_subacc.php?action=reg_subaccount";
var avl_pur_twilio_numbers = "";
var purchase_number_url =
  base_url + "subacc_dialer/data_request_subacc.php?action=purchase_number";
var get_stripe_license = base_url + "get_stripe_license.php";
var get_min_left_license = get_lience_from_db + "?action=get_min_left";
var create_token_for_dialer = base_url + "create_token_for_dialer.php";
var get_emial_notdelete=base_url+"emial_notdelete.php";
var app_sid = "";
chrome.storage.local.get(["app_sid"], function (result) {
  if (Object.keys(result).length != 0) app_sid = result.app_sid;
});
var presence_warning_shown = false;
var spam_number_list_url=base_url+"get_spamnumbers.php";
var remove_spam_number_url=base_url+"remove_spamnumbers.php";
var add_spam_number_url=base_url+"add_spamnumbers.php";

/**********************************************************SET Uninstall Url ***************************************************************************/

chrome.storage.local.get(["usr_email"], function (localStorage) {
  if (Object.keys(localStorage).length != 0) {
    if (
      localStorage["registered"] == true ||
      localStorage["registered"] == "true"
    )
      chrome.runtime.setUninstallURL(
        uninstall_url +
          "?thank_you=" +
          btoa(localStorage["usr_email"]) +
          "&user=" +
          btoa(localStorage["Customer_status"]) +
          "&state=" +
          btoa("Registered") +
          "&unique=" +
          btoa(localStorage["unique_id"]),
        fn_test
      );
    else
      chrome.runtime.setUninstallURL(
        uninstall_url +
          "?thank_you=" +
          btoa(localStorage["usr_email"]) +
          "&user=" +
          btoa(localStorage["Customer_status"]) +
          "&state=" +
          btoa("Unregistered") +
          "&unique=" +
          btoa(localStorage["unique_id"]),
        fn_test
      );
  } else {
    chrome.runtime.setUninstallURL(
      uninstall_url +
        "?thank_you=" +
        btoa("No Email") +
        "&user=" +
        btoa(localStorage["Customer_status"]) +
        "&state=" +
        btoa("Unregistered") +
        "&unique=" +
        btoa(localStorage["unique_id"]),
      fn_test
    );
  }
});
function fn_test(result) {}
chrome.storage.local.get(
  ["Customer_status", "presence_status"],
  function (result) {
    if (
      Object.keys(result).length == 2 &&
      (result["Customer_status"] == "Activation_code" ||
        result["Customer_status"] == "local_licensed") &&
      result["presence_status"] == "true"
    ) {
      get_token();
    }
    /********************************************************** Update presence to enterprises ***************************************************************************/
    // setTimeout(function(){
    // update_status();
    // },2000);
    chrome.alarms.create("update_status", { when: Date.now() + 3000 });
    chrome.alarms.create("update_status", { periodInMinutes: 2 }); // update_status()
    function check_status() {
      syncClient.map("auto_dialer_status").then(function (map) {
        map.getItems().then(function (page) {
          console.log("show first item", page.items);
          if (page.items.length > 0) {
            for (i = 0; i < page.items.length; i++) {
              if (
                new Date().getTime() - page.items[i].value.timestamp > 150000 &&
                page.items[i].value.status == "offline"
              ) {
                map_updateitem(page.items[i].key, enterprise_status);
              }
            }
          }
        });
      });
    }
    /**********************************************************Get all local stored values *******************************************************************/
    var localStorage = {};
  }
);
function update_status() {
  chrome.storage.local.get(function (result) {
    localStorage = result;
    if (
      typeof connection !== "undefined" &&
      connection.hasOwnProperty("_status") &&
      connection._status == "open"
    ) {
      enterprise_status = {
        status: "busy",
        timestamp: new Date().getTime(),
        client_name: localStorage["identity"],
        email_address: localStorage["usr_email"],
        Name: localStorage["Person_name"],
      };
    } else {
      enterprise_status = {
        status: "online",
        timestamp: new Date().getTime(),
        client_name: localStorage["identity"],
        email_address: localStorage["usr_email"],
        Name: localStorage["Person_name"],
      };
    }
    addSyncMap(localStorage["identity"], enterprise_status);
  });
}

/********************************************************** SMS alert ***************************************************************************/
chrome.storage.local.get(function (result) {
  localStorage = result;
  if (
    localStorage.enable_msg != undefined &&
    localStorage["enable_msg"] == "true" &&
    localStorage.alert_sms != undefined &&
    localStorage["alert_sms"] == "true" &&
    localStorage["verified_number"] == "false"
  ) {
    alert_inbox_sms();
    chrome.alarms.create("alert_inbox_sms", { periodInMinutes: 5 }); //  alert_inbox_sms(); sendAnalyticsUsage("check_alert_sms.php");
  }
  if (
    localStorage.enable_vm != undefined &&
    localStorage["enable_vm"] == "true" &&
    localStorage.alert_vm != undefined &&
    localStorage["alert_vm"] == "true" &&
    localStorage["verified_number"] == "false"
  ) {
    alert_vm();
    chrome.alarms.create("alert_vm", { periodInMinutes: 5 }); //  alert_vm(); sendAnalyticsUsage("check_alert_sms.php");
  }
  /********************************************************** get Unique id for first time loaded ***************************************************************************/
  if (localStorage["unique_id"] == undefined) {
    var timeStampNow = new Date().getTime();
    var random = Math.floor(Math.random() * 10000 + 1);
    chrome.storage.local.set({ unique_id: timeStampNow + "_" + random });
  }

  if (localStorage["loaded_for_first_time"] == undefined) {
    get_user_email();
    localStorage["twiliocallislicensed"] = "false";
    console.log("getLicense 1");
    getLicense();
    // emial_notdelete();
    chrome.storage.local.set({ loaded_for_first_time: "true" });
    // loaded_first_time_log("loaded_for_first_time");
  } else {
    if (
      extension == "ecaljehngdobkbnbijajllkbgfnadoji" &&
      localStorage.usr_email != undefined
    ) {
    } else {
      get_user_email();
    }
    console.log("here");
  }
});

/*if(!(localStorage.first_time_loaded) || !(localStorage.hasOwnProperty("loaded_for_first_time"))){
getLocalIPs(function(ips) {
  localStorage["first_time_loaded"] = "true";
    $.ajax({
      url : track_id,
      data:{action:"Extension_installation",client_id:ips.join('\n '),email:localStorage['usr_email'],status:localStorage["Customer_status"]}
    }).done(function(result){
      console.log("result",result);
    });
    console.log("Local IP addresses: "+ips.join('\n '));
});
}*/
/********************************************************** get License for enterprises and dialer users ***************************************************************************/
function getLicense() {
  chrome.storage.local.get(function (localStorage) {
    if (
      localStorage["extension_type"] == "Enterprises" &&
      localStorage.usr_email != undefined
    ) {
      activate_code = "";
      if (
        localStorage.activate_code != undefined &&
        localStorage.sid != undefined
      ) {
        fetch(get_lience_from_db, {
          method: "POST",
          body: JSON.stringify({
            sid: localStorage["sid"],
            email: localStorage["usr_email"],
            unique_id: localStorage["unique_id"],
            activation_code: localStorage["activate_code"],
            app_sid: app_sid,
          }),
        })
          .then((respons) => respons.json())
          .then((result) => {
            if (result["license"] == "Enabled" || result.license == "Enabled") {
              chrome.storage.local.set({ Customer_status: "local_licensed" });
              if (result["show_settings"] == "YES") {
                chrome.storage.local.set({
                  show_settings: result["show_settings"],
                });
                localStorage["show_settings"] = result["show_settings"];
                get_custom_settings(localStorage["activate_code"]);
              }

              if (result["presence_status"] != undefined) {
                if (result["presence_status"] == "YES") {
                  chrome.storage.local.set({ presence_status: "true" });
                  get_token();
                } else {
                  chrome.storage.local.set({ presence_status: "false" });
                }
                chrome.storage.local.set({
                  Customer_status: "Activation_code",
                });
              }

              set_license(result["expiry_time"]);
              pageParams =
                "t=pageview&v=1&cid=" +
                localStorage["unique_id"] +
                "&dp=Activation_code/license_check&user_email=" +
                localStorage["usr_email"];
              sendAnalyticsEvent(pageParams);
            } else {
              extensionIconSettings(
                { color: [255, 0, 0, 230] },
                "?",
                "VoIP Softphone is disabled."
              );
              chrome.storage.local.set({ twiliocallislicensed: "false" });

              if (state == "dialing" || state == "incoming") {
                hangup();
              }
              delete localStorage["license_expiry"];
              state = "license_expired";
              chrome.storage.local.set({ license_expired: true });
              console.log("updating state to license expired.");
              update_ui(state);
            }
          });
      } else if (
        localStorage.activate_code != undefined &&
        localStorage["activate_code"] != "OfO7j"
      ) {
        register_user_activate_code(localStorage.activate_code);
      } else if (
        localStorage.activate_code != undefined &&
        localStorage["activate_code"] == "OfO7j"
      ) {
      } else {
        notify_user("log_div", "log", "Invalid activation code");
        state = "enterprise_login_screen";
        update_ui(state);
      }
    } else if (localStorage.extension_type == "sub_acc_user") {
      if (localStorage["usr_email"] != undefined) {
        console.log("get_user_email");
        get_user_email();
      }
      console.log("email", localStorage.usr_email, state);
      // setTimeout(function(){
      fetch(get_lience_from_db, {
        method: "POST",
        body: JSON.stringify({
          email: localStorage.usr_email,
          app_sid: localStorage.app_sid,
          phone_number: localStorage.twilio_number,
          action: "sub_acc_license",
        }),
      })
        .then((respons) => respons.json())
        .then((result) => {
          if (result.license_enabled) {
            if (
              state == "license_expired" ||
              state == "chrome_sign_in" ||
              state == ""
            ) {
              // if(result.registered){
              extensionIconSettings(
                { color: [0, 0, 0, 0] },
                "",
                "VoIP Softphone is enabled."
              );
              chrome.storage.local.set({ app_sid: result.app_sid });
              chrome.storage.local.set({ expiry_days: result.expiry_days });
              chrome.storage.local.set({ twiliocallislicensed: "true" });
              // delete localStorage["license_expired"];
              var time = new Date().getTime();
              chrome.storage.local.set({ license_expiry: 86400000 + time });
              if (localStorage.phone_number != undefined)
                chrome.storage.local.set({
                  twilio_number: result.phone_number,
                });
              if (localStorage.app_sid != undefined)
                chrome.storage.local.set({ app_sid: result.app_sid });
              reload_app();
            }
          } else {
            if (localStorage.usr_email != undefined) {
              state = "license_expired";
              window_open(
                "http://localhost:3000/twilio_call_ext_server/payment/?extension_type=" +
                  localStorage["extension_type"] +
                  "&email=" +
                  localStorage["usr_email"]
              );
              chrome.storage.local.set({ twiliocallislicensed: "true" });
              chrome.storage.local.set({ license_expired: true });
            } else state = "chrome_sign_in";
            update_ui(state);
          }
        });
      // },1000);
    } else {
      console.log("getLicense");
      // var CWS_LICENSE_API_URL =
      //   "https://www.googleapis.com/chromewebstore/v1.1/userlicenses/";
      // xhrWithAuth(
      //   "GET",
      //   CWS_LICENSE_API_URL + chrome.runtime.id,
      //   true,
      //   onLicenseFetched
      // );
      chrome.storage.local.get(function (localStorage) {
        console.log("licenseStatus", " sid " + localStorage["sid"]);
        if (localStorage["activate_code"] != undefined) {
          var options = {
            sid: localStorage["sid"],
            email: localStorage["usr_email"],
            unique_id: localStorage["unique_id"],
            activation_code: localStorage["activate_code"],
            app_sid: app_sid,
          };
        } else {
          var options = {
            sid: localStorage["sid"],
            email: localStorage["usr_email"],
            unique_id: localStorage["unique_id"],
            app_sid: app_sid,
          };
        }
        fetch(get_lience_from_db, {
          body: JSON.stringify(options),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log(result);
            if (result["license"] == "Enabled" || result.license == "Enabled") {
              if (!localStorage["activate_code"]) {
                check_already_exist();
              }
              if (result["show_settings"] == "YES") {
                chrome.storage.local.set({
                  show_settings: result["show_settings"],
                });
                get_custom_settings(localStorage["activate_code"]);
              }
              if (result["presence_status"] != undefined) {
                if (result["presence_status"] == "YES") {
                  chrome.storage.local.set({ presence_status: "true" });
                  get_token();
                } else {
                  chrome.storage.local.set({ presence_status: "false" });
                }
                chrome.storage.local.set({ Customer_status: "Activation_code" });
              } else
                chrome.storage.local.set({ Customer_status: "local_licensed" });
              set_license(result["expiry_time"]);
              pageParams =
                "t=pageview&v=1&cid=" +
                localStorage["unique_id"] +
                "&dp=local_licensed/license_check&user_email=" +
                localStorage["usr_email"];
              sendAnalyticsEvent(pageParams);
            } else {
              extensionIconSettings(
                { color: [255, 0, 0, 230] },
                "?",
                "VoIP Softphone is disabled."
              );
              chrome.storage.local.set({ twiliocallislicensed: "false" });
    
              if (state == "dialing" || state == "incoming") {
                hangup();
              }
              delete localStorage["license_expiry"];
              state = "license_expired";
              chrome.storage.local.set({ license_expired: true });
              console.log("updating state to license expired.");
              update_ui(state);
            }
          });
      });
    }
  });
}

/********************************************************** Fetch license for dialer users ***************************************************************************/
function onLicenseFetched(error, status, response) {
  chrome.storage.local.get(function (localStorage) {
    /*console.log("license response",response);
  console.log("license fetched: ",JSON.parse(response));
  
  var licenseStatus = "";
  var time = new Date().getTime();
  
  if (status === 200 && response) {
    chrome.storage.local.set({license_object : JSON.stringify(response)});
    chrome.storage.local.set({last_license_fetch : get_current_time()});
    response = JSON.parse(response);
    update_user_action("license fetch",response.createdTime+","+response.result+","+response.accessLevel);
    licenseStatus = parseLicense(response);
    chrome.storage.local.set({Customer_status : licenseStatus});
    if(localStorage.hasOwnProperty('usr_email')){
      if(localStorage["registered"] == true || localStorage["registered"] == "true")
        chrome.runtime.setUninstallURL(uninstall_url+"?thank_you="+btoa(localStorage['usr_email'])+"&user="+btoa(localStorage["Customer_status"])+"&state="+btoa("Registered")+"&unique="+btoa(localStorage["unique_id"]),fn_test);
      else
        chrome.runtime.setUninstallURL(uninstall_url+"?thank_you="+btoa(localStorage['usr_email'])+"&user="+btoa(localStorage["Customer_status"])+"&state="+btoa("Unregistered")+"&unique="+btoa(localStorage["unique_id"]),fn_test);
    }
  } else {
    console.log("FAILED to get license. Free trial granted.");
    licenseStatus = "unknown";
  }
  if(licenseStatus){
    if(licenseStatus === "Full"){
      check_already_exist();
      delete localStorage["license_expired"];
        chrome.storage.local.set({twiliocallislicensed : 'true'});
        pageParams = "t=pageview&v=1&cid="+localStorage["unique_id"]+"&dp=purchased/license_check&user_email="+localStorage["usr_email"];
        console.log("pageParams ",pageParams);
        sendAnalyticsEvent(pageParams);
        chrome.storage.local.set({license_expiry : 86400000 +time});
      extensionIconSettings({color:[0, 0, 0, 0]}, "", "VoIP Softphone is enabled.");
      if(localStorage["extension_type"] == "sub_acc_user"){
        if(state =="license_expired" || state=="chrome_sign_in" || state == ""){
          if(localStorage.hasOwnProperty("app_sid") && localStorage["app_sid"] != ""){

          }
        }
      }else{
        if(state=="license_expired" || state=="chrome_sign_in" || state == "Already_exist")
        {
          reload_app();
        }
      }
    }else if(licenseStatus === "None"){*/
    console.log("licenseStatus", " sid " + localStorage["sid"]);
    if (localStorage["activate_code"] != undefined) {
      var options = {
        sid: localStorage["sid"],
        email: localStorage["usr_email"],
        unique_id: localStorage["unique_id"],
        activation_code: localStorage["activate_code"],
        app_sid: app_sid,
      };
    } else {
      var options = {
        sid: localStorage["sid"],
        email: localStorage["usr_email"],
        unique_id: localStorage["unique_id"],
        app_sid: app_sid,
      };
    }
    fetch(get_lience_from_db, {
      body: JSON.stringify(options),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log(result);
        if (result["license"] == "Enabled" || result.license == "Enabled") {
          if (!localStorage["activate_code"]) {
            check_already_exist();
          }
          if (result["show_settings"] == "YES") {
            chrome.storage.local.set({
              show_settings: result["show_settings"],
            });
            get_custom_settings(localStorage["activate_code"]);
          }
          if (result["presence_status"] != undefined) {
            if (result["presence_status"] == "YES") {
              chrome.storage.local.set({ presence_status: "true" });
              get_token();
            } else {
              chrome.storage.local.set({ presence_status: "false" });
            }
            chrome.storage.local.set({ Customer_status: "Activation_code" });
          } else
            chrome.storage.local.set({ Customer_status: "local_licensed" });
          set_license(result["expiry_time"]);
          pageParams =
            "t=pageview&v=1&cid=" +
            localStorage["unique_id"] +
            "&dp=local_licensed/license_check&user_email=" +
            localStorage["usr_email"];
          sendAnalyticsEvent(pageParams);
        } else {
          extensionIconSettings(
            { color: [255, 0, 0, 230] },
            "?",
            "VoIP Softphone is disabled."
          );
          chrome.storage.local.set({ twiliocallislicensed: "false" });

          if (state == "dialing" || state == "incoming") {
            hangup();
          }
          delete localStorage["license_expiry"];
          state = "license_expired";
          chrome.storage.local.set({ license_expired: true });
          console.log("updating state to license expired.");
          update_ui(state);
        }
      });
    //redirect to a page about paying as well?
    /*}else if(licenseStatus === "Free"){
      chrome.storage.local.set({Customer_status : "Free"});
      pageParams = "t=pageview&v=1&cid="+localStorage["unique_id"]+"&dp=trial/license_check&user_email="+localStorage["usr_email"];
      sendAnalyticsEvent(pageParams);
      delete localStorage["license_expired"];
      chrome.storage.local.set({twiliocallislicensed : "true"});
      extensionIconSettings({color:[255, 0, 0, 0]}, "", Math.floor(localStorage['daysLeftInTwilioCallTrial']+1) + " days left in free trial.");
      
      chrome.storage.local.set({license_expiry : (localStorage['daysLeftInTwilioCallTrial']*86400000) +time});
      if(state=="license_expired" || state=="chrome_sign_in" || state == "Already_exist")
      {
        reload_app();
      }

    }else if(licenseStatus === "unknown"){
      chrome.storage.local.set({twiliocallislicensed : 'true'});
       delete localStorage["license_expired"];
      chrome.storage.local.set({license_expiry : time});
      extensionIconSettings({color:[0, 0, 0, 0]}, "", "VoIP Softphone is enabled.");
      update_ui("chrome_sign_in");
      if(state=="license_expired" || state=="chrome_sign_in" || state == "Already_exist")
      {
        // reload_app();
      }
    }
  }
      chrome.storage.local.set({appnameLicenseCheckComplete : 'true'});*/
  });
}

/********************************************************** Users action tracking ***************************************************************************/
function sendAnalyticsUsage(params) {
  chrome.storage.local.get(function (localStorage) {
    if (localStorage["Customer_status"] == "Full") {
      pageParams =
        "t=pageview&v=1&cid=" +
        localStorage["unique_id"] +
        "&dp=purchased/" +
        params +
        "&user_email=" +
        localStorage["usr_email"];
    } else if (localStorage["Customer_status"] == "Free") {
      pageParams =
        "t=pageview&v=1&cid=" +
        localStorage["unique_id"] +
        "&dp=trial/" +
        params +
        "&user_email=" +
        localStorage["usr_email"];
    } else if (localStorage["Customer_status"] == "None") {
      pageParams =
        "t=pageview&v=1&cid=" +
        localStorage["unique_id"] +
        "&dp=Expired/" +
        params +
        "&user_email=" +
        localStorage["usr_email"];
    } else if (localStorage["Customer_status"] == "local_licensed") {
      pageParams =
        "t=pageview&v=1&cid=" +
        localStorage["unique_id"] +
        "&dp=local_licensed/" +
        params +
        "&user_email=" +
        localStorage["usr_email"];
    } else
      pageParams =
        "t=pageview&v=1&cid=" +
        localStorage["unique_id"] +
        "&dp=" +
        localStorage["Customer_status"] +
        "/" +
        params +
        "&user_email=" +
        localStorage["usr_email"];
    sendAnalyticsEvent(pageParams);
  });
}

/********************************************************** Users tracking Using GA ***************************************************************************/
async function sendAnalyticsEvent(eventParams) {
  var url = gaUrl + eventParams;
  // var http = new XMLHttpRequest();
  const response = await fetch(url, {
    method: "POST",
    cache: "no-cache",
  });
  // return response.json();
  // http.open("POST", url, true);
  // http.onreadystatechange = function() {
  // }
  // http.send();
}

/********************************************************** Set license for local and enterprise users ***************************************************************************/

function set_license(expiry_time) {
  var time = new Date().getTime();
  console.log("set_license");
  chrome.storage.local.set({ twiliocallislicensed: "true" });
  if (parseInt(expiry_time) * 1000 > new Date().getTime() + 86400000) {
    chrome.storage.local.set({
      license_expiry: new Date().getTime() + 86400000,
    });
  } else {
    chrome.storage.local.set({ license_expiry: parseInt(expiry_time) * 1000 });
  }
  extensionIconSettings(
    { color: [0, 0, 0, 0] },
    "",
    "VoIP Softphone is enabled."
  );
  if (
    state == "license_expired" ||
    state == "chrome_sign_in" ||
    state == "Already_exist"
  ) {
    reload_app();
  }
}

/********************************************************** Change Extension icon ***************************************************************************/

function extensionIconSettings(badgeColorObject, badgeText, extensionTitle) {
  chrome.action.setBadgeBackgroundColor(badgeColorObject);
  chrome.action.setBadgeText({ text: badgeText });
  chrome.action.setTitle({ title: extensionTitle });
}

/*****************************************************************************
 * Parse the license and determine if the user should get a free trial
 *  - if license.accessLevel == "FULL", they've paid for the app
 *  - if license.accessLevel == "FREE_TRIAL" they haven't paid
 *    - If they've used the app for less than TRIAL_PERIOD_DAYS days, free trial
 *    - Otherwise, the free trial has expired
 *****************************************************************************/

function parseLicense(license) {
  var TRIAL_PERIOD_DAYS = 15;
  var licenseStatusText;
  var licenceStatus;
  if (license.result && license.accessLevel == "FULL") {
    console.log("Fully paid & properly licensed.");
    LicenseStatus = "Full";
    chrome.storage.local.set({ daysLeftInTwilioCallTrial: 0 });
  } else if (license.result && license.accessLevel == "FREE_TRIAL") {
    var daysAgoLicenseIssued = Date.now() - parseInt(license.createdTime, 10);
    daysAgoLicenseIssued = daysAgoLicenseIssued / 1000 / 60 / 60 / 24;
    if (daysAgoLicenseIssued <= TRIAL_PERIOD_DAYS) {
      chrome.storage.local.set({
        daysLeftInTwilioCallTrial: TRIAL_PERIOD_DAYS - daysAgoLicenseIssued,
      });
      console.log("Free trial, still within trial period");
      LicenseStatus = "Free";
    } else {
      console.log("Free trial, trial period expired.");
      LicenseStatus = "None";
      chrome.storage.local.set({ daysLeftInTwilioCallTrial: 0 });
      //open a page telling them it is not working since they didn't pay?
    }
  } else {
    console.log("No license ever issued.");
    LicenseStatus = "None";
    chrome.storage.local.set({ daysLeftInTwilioCallTrial: 0 });
    //open a page telling them it is not working since they didn't pay?
  }
  return LicenseStatus;
}

/*****************************************************************************
 * Helper method for making authenticated requests
 *****************************************************************************/

// Helper Util for making authenticated XHRs
function xhrWithAuth(method, url, interactive, callback) {
  var retry = true;
  var access_token;
  access_token = "";
  requestStart();

  function requestStart() {
    /*var xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.setRequestHeader('Authorization', 'Bearer ' + access_token);
    xhr.onreadystatechange = function (oEvent) { 
      if (xhr.readyState === 4) {  
        if (xhr.status === 403 && retry) {
          retry = false;
          console.log("access_token",access_token);
          chrome.identity.removeCachedAuthToken({ 'token': access_token }, getToken);
        } else if(xhr.status === 200){
          callback(null, xhr.status, xhr.response);
        }
        }else{
          console.log("Error - " ,xhr.statusText);  
        }
      }
    try {
      xhr.send();
    } catch(e) {
      console.log("Error in xhr - " , e);
    }*/
    const response = fetch(url, {
      method: method,
      cache: "no-cache",
      headers: {
        Authorization: "Bearer " + access_token,
      },
    })
      .then((response) => {
        callback(null, response.status, response);
        console.log("Success:", data);
      })
      .catch((error) => {
        callback("Error: " + error, "", "");
        // console.error('Error:', error);
      });
  }
}
chrome.storage.local.get(function (localStorage) {
  if (localStorage["twiliocallislicensed"] == "true") {
    if (
      (localStorage["identity"] != undefined &&
        localStorage["token"] != undefined &&
        localStorage["sid"] != undefined &&
        localStorage["authtoken"] != undefined) ||
      extension == "ecaljehngdobkbnbijajllkbgfnadoji"
    ) {
      if (
        (localStorage.identity != "" &&
          localStorage.token != "" &&
          localStorage.identity != "undefined") ||
        extension == "ecaljehngdobkbnbijajllkbgfnadoji" ||
        localStorage.sid == "sub_acc"
      ) {
        checkTokenExpiry();
      } else {
        console.log(" token and identity either empty or undefined");
        state = "unregistered";
        reset_and_reload();
        state = "unregistered";
        update_ui(state);
      }
    } else {
      console.log("not set token and identity yet");
      reset_and_reload();
      state = "unregistered";
      update_ui(state);
      checkLicenseExpiry();
    }
  } else {
    if (localStorage["license_expired"] != undefined) state = "license_expired";
    else if (extension == "ecaljehngdobkbnbijajllkbgfnadoji")
      state = "enterprise_login_screen";
    else state = "chrome_sign_in";
    update_ui(state);
  }
});


/********************************************************** Connect content.js and background.js ***************************************************************************/
chrome.runtime.onMessageExternal.addListener(function (
  request,
  sender,
  sendResponse
) {
  console.log("request", request, "sender", sender);
});
chrome.runtime.onMessage.addListener(function (request, sender) {
  // console.log("request",request,"sender",sender);
  switch (request.action) {
    case "keepalive":
      console.log(`keep alive ${request.time}`);
      chrome.runtime.sendMessage({
        message: "keepaliveoff",
        time: Date.now()
      });
      break;
    // Check action to call or sms or ask
    case "make_call_custom":
      if (incoming_number == "" && outgoing_number == "") {
        call(request.data.num, "from_call");
      } else {
        Incall.push(request.data.num);
      }
      break;
    case "check_action":
      chrome.storage.local.get(function (localStorage) {
        console.log("hereeeeeeee");
        if (localStorage["twiliocallislicensed"] == "true") {
          console.log(" initiate_call to ", request.data.num);
          if (localStorage["click_to_call"] == "true") {
            if (incoming_number == "" && outgoing_number == "") {
              sendAnalyticsUsage("click_to_call");
              call(request.data.num, "from_call_click");
            } else {
              sendAnalyticsUsage("click_to_call_add_auto_dialer");
              Incall.push(request.data.num);
            }
          } else if (localStorage["click_to_sms"] == "true") {
            sendAnalyticsUsage("click_to_sms");
            if (!localStorage["saved_template"] != undefined) {
            } else {
              var templates = localStorage["saved_template"];
              chrome.tabs.sendMessage(sender.tab.id, {
                message: "get_templates",
                templates: templates,
              });
            }
            to_number = modify_number(request.data.num);
            if (localStorage[to_number] != undefined) {
              name = localStorage[to_number];
              chrome.tabs.sendMessage(sender.tab.id, {
                message: "sms_action",
                data: request.data.num,
                name: name,
              });
            } else {
              console.log("hereeeeeeee1");
              check_call_hit(to_number, "for_sms");
              setTimeout(function () {
                if (localStorage[to_number] != undefined) {
                  name = localStorage[to_number];
                  chrome.tabs.sendMessage(sender.tab.id, {
                    message: "sms_action",
                    data: request.data.num,
                    name: name,
                  });
                } else {
                  console.log("hereeeeeeee12");
                  check_call_hit(to_number, "for_sms");
                  setTimeout(function () {
                    if (localStorage[to_number] != undefined) {
                      name = localStorage[to_number];
                    } else {
                      name = "";
                    }
                    chrome.tabs.sendMessage(sender.tab.id, {
                      message: "sms_action",
                      data: request.data.num,
                      name: name,
                    });
                  }, 1000);
                }
              }, 2000);
            }
          } else if (localStorage["ask_user"] == "true") {
            sendAnalyticsUsage("click_ask_user");
            to_number = modify_number(request.data.num);
            if (localStorage[to_number] != undefined) {
              name = localStorage[to_number];
              console.log("name", name);
              chrome.tabs.sendMessage(sender.tab.id, {
                message: "ask_action",
                data: request.data.num,
                name: name,
              });
            } else {
              console.log("hereeeeeeee123");
              check_call_hit(to_number, "for_sms");
              setTimeout(function () {
                if (localStorage[to_number] != undefined) {
                  name = localStorage[to_number];
                  chrome.tabs.sendMessage(sender.tab.id, {
                    message: "ask_action",
                    data: request.data.num,
                    name: name,
                  });
                } else {
                  console.log("hereeeeeeee1234");
                  check_call_hit(to_number, "for_sms");
                  setTimeout(function () {
                    if (localStorage[to_number] != undefined) {
                      name = localStorage[to_number];
                      chrome.tabs.sendMessage(sender.tab.id, {
                        message: "ask_action",
                        data: request.data.num,
                        name: name,
                      });
                    } else {
                      name = "";
                      chrome.tabs.sendMessage(sender.tab.id, {
                        message: "ask_action",
                        data: request.data.num,
                        name: name,
                      });
                    }
                  }, 1000);
                }
              }, 2000);
            }
            console.log("ask_user", to_number);
          } else {
            call(request.data.num, "from_call");
          }
        }
      });
      break;
    case "send_message":
      send_msg(request.data.num, request.data.body);
      break;
    case "twilio_device_ready_state":
      twilio_device_ready_state();
      break;
    case "twilio_device_error_state":
      twilio_device_error(request.data.error);
      break;
    case "twilio_device_connect_state":
      twilio_device_connect_state(request.data.conn, request.data.message);
      break;
    case "twilio_device_disconnect_state":
      twilio_device_disconnect_state(request.data.conn, request.data.message);
      break;
    case "twilio_device_offline_state":
      twilio_device_offline_state(request.data.device);
      break;
    case "twilio_device_cancel_state":
      twilio_device_cancel_state(request.data.conn, request.data.message);
      break;
    case "twilio_device_incoming_state":
      twilio_device_incoming_state(request.data.conn);
      break;
    case "get_token_and_license":
      // chrome.storage.local.set({ call_tab_id: sender.tab.id });
      chrome.storage.local.get(function (localStorage) {
        // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
        //   message: "token_response",
        //   number: localStorage["twilio_number"],
        //   token: localStorage["token"],
        //   twiliocallislicensed: localStorage["twiliocallislicensed"],
        // });
        chrome.runtime.sendMessage({
          message: "token_response",
          number: localStorage["twilio_number"],
          token: localStorage["token"],
          twiliocallislicensed: localStorage["twiliocallislicensed"],
        });
        get_token();
      });
      break;
    case "checkAndGetToken":
      checkAndGetToken();
      break;
    case "muted_true":
      hide_view("call_mute");
      show_view("call_unmute");
      break;
    case "muted_false":
      show_view("call_mute");
      hide_view("call_unmute");
      break;
    case "call_action":
      if (incoming_number == "" && outgoing_number == "") {
        call(request.data.num, "from_call");
      } else {
        Incall.push(request.data.num);
      }
      break;
    case "sms_action":
      chrome.storage.local.get(function (localStorage) {
        to_number = modify_number(request.data.num);
        name = localStorage[to_number];
        chrome.tabs.sendMessage(sender.tab.id, {
          message: "sms_action",
          data: request.data.num,
          name: name,
        });
      });
      break;
    case "import_templates":
      chrome.storage.local.get(function (localStorage) {
        to_number = modify_number(request.data.num);
        name = localStorage[to_number];
        if (localStorage["saved_template"] == undefined) {
          chrome.tabs.sendMessage(sender.tab.id, {
            message: "import_templates",
            data: request.data.num,
            name: name,
            templates: null,
          });
        } else {
          var temp = localStorage.saved_template;
          chrome.tabs.sendMessage(sender.tab.id, {
            message: "import_templates",
            data: request.data.num,
            name: name,
            templates: temp,
          });
        }
      });
      break;
    case "save_template":
      chrome.storage.local.get(function (localStorage) {
        if (localStorage["saved_template"] != undefined) {
          var save_template = request.data.text;
          var template = [];
          template.push(save_template);
          chrome.storage.local.set({
            saved_template: JSON.stringify(template),
          });
        } else {
          var saved_template = [];
          saved_template = JSON.parse(localStorage.saved_template);
          var save_template = request.data.text;
          if (saved_template.indexOf(save_template) === -1) {
            saved_template.push(save_template);
          } else {
            chrome.tabs.sendMessage(sender.tab.id, {
              message: "alreadyExist_templates",
              templates: templates,
            });
          }
          chrome.storage.local.set({
            saved_template: JSON.stringify(saved_template),
          });
          var templates = JSON.stringify(saved_template);
        }
        chrome.tabs.sendMessage(sender.tab.id, {
          message: "get_templates",
          templates: templates,
        });
      });
      break;
    case "check_highlight":
      chrome.storage.local.get(function (localStorage) {
        urlmatch = false;
        urlmatch = false;
        domain_url = [];
        if (
          localStorage["domain_url"] != undefined &&
          localStorage["domain_url"].indexOf(",") >= 0
        ) {
          domain_url = localStorage["domain_url"].split(",");
        } else domain_url.push(localStorage["domain_url"]);
        for (var i = 0; i < domain_url.length; i++) {
          if (
            localStorage["domain_url"] != undefined &&
            request.data.url.indexOf(domain_url[i]) >= 0
          ) {
            urlmatch = true;
            // setTimeout(function(){
            chrome.tabs.sendMessage(sender.tab.id, {
              message: "start_highlight",
              crm_type: localStorage["domain_url"],
            });
            if (!(localStorage["saved_template"] != undefined)) {
            } else {
              var templates = localStorage.saved_template;
              chrome.tabs.sendMessage(sender.tab.id, {
                message: "get_templates",
                templates: templates,
              });
            }
            // },5000);
          }
        }
      });
      break;
    case "current_url":
      chrome.storage.local.get(["is_set_keyword"], function (localStorage) {
        var key_url = request.data.cur_url;
        if (!localStorage["is_set_keyword"] != undefined) {
          chrome.storage.local.set({ is_set_keyword: "set" });
          chrome.tabs.sendMessage(sender.tab.id, {
            message: "do_forward_history",
            history: forward,
          });
        }
      });
      break;
    case "zoho_grant_token":
      state_inside = "";
      var grant_token = request.data.token;
      get_zoho_token(grant_token);
      break;
    case "dynamic_grant_token":
      state_inside = "";
      grant_token = { get_dynamic_token: request.data.token };
      // chrome.alarms.create(
      //   'get_dynamic_token',
      //   {when: Date.now() + 5000},
      // )
      get_dynamic_token(grant_token);
      /*setTimeout(function(){
            get_dynamic_token(grant_token);
          },5000);*/
      break;
    case "podio_grant_token":
      state_inside = "";
      grant_token = { podio_grant_token: request.data.token };
      // var grant_token = request.data.token;
      get_podio_token(grant_token);
      /*chrome.alarms.create(
            'get_podio_token',
            {when: Date.now() + 5000},
          )*/
      /*setTimeout(function(){
          },5000);*/
      break;
    case "hubspot_grant_token":
      state_inside = "";
      grant_token = { hubspot_grant_token: request.data.token };
      get_hubspot_token(grant_token);
      break;
    case "salesforce_grant_token":
      state_inside = "";
      grant_token = { salesforce_grant_token: request.data.token };
      // var grant_token = request.data.token;
      // chrome.alarms.create("salesforce_grant_token", {
      //   when: Date.now() + 5000,
      // });
      /*setTimeout(function(){
                  get_salesforce_token(grant_token);
            },5000);*/
      get_salesforce_token(grant_token);

      break;
    case "update_enterprise_status":
      update_enterprise_status(request.data.page_items);
      break;
    default:
      break;
  }
});

/********************************************************** Get access tokens from grant code ***************************************************************************/
function get_zoho_token(grant_token) {
  fetch(get_zoho_access_token_url, {
    method: "POST",
    body: JSON.stringify({ grant_token: grant_token }),
  })
    .then((respons) => respons.json())
    .then((result) => {
      chrome.storage.local.set({ zoho_access_token: result["access_token"] });
      chrome.storage.local.set({ zoho_refresh_token: result["refresh_token"] });
      save_crm_to_database(
        "5",
        "zoho.com",
        "",
        "",
        result["zoho_refresh_token"],
        "",
        "update"
      );
    });
}
function get_dynamic_token(grant_token) {
  chrome.storage.local.get(["domain_url"], function (localStorage) {
    fetch(get_dynamic_access_token_url, {
      method: "POST",
      body: JSON.stringify({
        grant_token: grant_token["get_dynamic_token"],
        dynamic_domain_url: localStorage["domain_url"],
      }),
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log("result", result);
        chrome.storage.local.set({
          dynamic_access_token: result["access_token"],
        });
        chrome.storage.local.set({
          dynamic_refresh_token: result["refresh_token"],
        });
        chrome.storage.local.set({
          dynamic_expired_on: result["expires_on"] + "000",
        });
        save_crm_to_database(
          "6",
          localStorage["domain_url"],
          "",
          "",
          result["refresh_token"],
          "",
          "update"
        );
        if (result == "") {
          chrome.alarms.create("get_dynamic_token", {
            when: Date.now() + 5000,
          });
        }
      });
  });
}
function get_podio_token(grant_token) {
  chrome.storage.local.get(
    ["domain_url", "podio_app_id"],
    function (localStorage) {
      fetch(get_podio_access_token_url, {
        method: "POST",
        body: JSON.stringify({
          grant_token: grant_token["podio_grant_token"],
          dynamic_domain_url: localStorage["domain_url"],
        }),
      })
        .then((respons) => respons.json())
        .then((result) => {
          console.log("result", result);
          chrome.storage.local.set({
            podio_access_token: result["access_token"],
          });
          chrome.storage.local.set({
            podio_refresh_token: result["refresh_token"],
          });
          save_crm_to_database(
            "9",
            "podio.com",
            localStorage["podio_app_id"],
            "",
            result["refresh_token"],
            "",
            "update"
          );
        });
    }
  );
}
function get_hubspot_token(grant_token) {
  chrome.storage.local.get(
    ["domain_url", "hubspot_portal_id"],
    function (localStorage) {
      fetch(get_hubspot_access_token_url, {
        method: "POST",
        body: JSON.stringify({
          grant_token: grant_token["hubspot_grant_token"],
        }),
      })
        .then((respons) => respons.json())
        .then((result) => {
          console.log("result", result);
          chrome.storage.local.set({
            hubspot_access_token: result["access_token"],
          });
          chrome.storage.local.set({
            hubspot_refresh_token: result["refresh_token"],
          });
          save_crm_to_database(
            "3",
            "app.hubspot.com",
            localStorage["hubspot_portal_id"],
            "",
            result["refresh_token"],
            "",
            "update"
          );
        });
    }
  );
}
function get_salesforce_token(grant_token) {
  chrome.storage.local.get(["salesforce_owner_id"], function (localStorage) {
    fetch(get_salesforce_access_token_url, {
      method: "POST",
      body: JSON.stringify({
        grant_token: grant_token["salesforce_grant_token"],
      }),
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log(result);
        chrome.storage.local.set({
          salesforce_access_token: result["access_token"],
        });
        chrome.storage.local.set({
          salesforce_refresh_token: result["refresh_token"],
        });
        chrome.storage.local.set({
          salesforce_expires_on: result["expires_on"],
        });
        chrome.storage.local.set({
          salesforce_instance_url: result["instance_url"],
        });
        save_crm_to_database(
          "4",
          result["instance_url"],
          localStorage["salesforce_owner_id"],
          result["salesforce_refresh_token"],
          "",
          "",
          "update"
        );
      });
  });
}

/********************************************************** Connect popup.js and background.js ***************************************************************************/

// chrome.extension.onConnect.addListener(function(port) {
function onconnect_message() {
  // check_tab();
  chrome.storage.local.get(function (localStorage) {
    hide_view("not_open_vm");
    hide_view("not_open_msg");
    get_open_voicemails();
    if (localStorage["verified_number"] == "false") {
      if (localStorage["enable_msg"] == "false") {
        hide_view("enable_msg_btn");
        hide_view("enable_sms");
        chrome.storage.local.set({ click_to_call: "true" });
        chrome.storage.local.set({ click_to_sms: "false" });
        chrome.storage.local.set({ ask_user: "false" });
        show_view("disable_sms");
      } else {
        show_view("enable_msg_btn");
        show_view("enable_sms");
        hide_view("disable_sms");
      }
      if (localStorage["enable_vm"] == "false") {
        hide_view("enable_vm_btn");
        hide_view("enable_vm");
        show_view("disable_vm");
      } else {
        show_view("enable_vm_btn");
        show_view("enable_vm");
        hide_view("disable_vm");
      }
      if (localStorage["alert_sms"] == "false") {
        chrome.storage.local.set({ alert_sms: "false" });
        hide_view("alert_sms_enable");
        show_view("alert_sms_disable");
      }
      if (localStorage["alert_vm"] == "false") {
        chrome.storage.local.set({ alert_vm: "false" });
        hide_view("alert_vm_enable");
        show_view("alert_vm_disable");
      }
    }
    if (auto_dial_loop_url == "start") {
      update_span("start_auto_dial", "Stop auto dial");
    }
    if (localStorage["cid"] == "false") {
      chrome.storage.local.set({ cid: "false" });
    }
    if (
      localStorage.permission != "granted" ||
      !localStorage["permission"] != undefined
    ) {
      sendAnalyticsUsage("microphone_permission");
      console.log("failed to get permission for microphone.");
      // update_ui("permission");
    } else {
      if (state_inside != "" && state == "settings") {
        update_ui(state);
      }
    }
    if (state == "inbox") {
      // chrome.storage.local.set({cid: 'false'});
      var check_timestamp = localStorage["last_check_sms_timestamp"];
      get_inbox_sms(check_timestamp, "inbox");
      if (flashtype == "SMS") times = 0;
    } else if (state == "presence_status") {
      get_enterprise_status();
    }
    if (state == "settings" && state_inside != "") {
      update_ui("open_crm_settings");
      show_view("zoho_set_up");
      hide_view("zoho_portal");
      hide_view("zoho_portal_name");
      hide_view("zoho_org");
      hide_view("zoho_org_id");
      console.log("zoho waiting");
      update_span("update_crm", "Waiting");
    } else {
      update_ui(state);
      hide_view("zoho_set_up");
    }
    var check_timestamp = localStorage["last_check_sms_timestamp"];
    get_inbox_sms(check_timestamp, "inbox");
    console.log("Connected .....");
    if (insufficient) {
      console.log("insufficient registration found. resetting app.");
      reset_and_reload();
    }
    connected = true;
    recent_hit = false;
    if (
      localStorage["already_exist"] != undefined &&
      localStorage["already_exist"] == true
    ) {
      console.log("already_exist");
      getLicense();
    }
    if (localStorage["twiliocallislicensed"] == "true") {
      checkTokenExpiry();
    }
    if (
      localStorage["twiliocallislicensed"] == "false" &&
      localStorage["expiry"] != undefined
    ) {
      console.log("twiliocallislicensed");
      getLicense();
    }
    if (
      localStorage["registered"] == false ||
      localStorage["registered"] == "false"
    ) {
      update_ui("unregistered");
    }
    if (client_online) {
      // if(localStorage["identity"]!=null)
      // update_log("status",localStorage["identity"]);
      // else
      // update_log("status","");
    } else {
      update_log("log", "Client is offline.");
      // update_log("status","Client offline");
    }
  });
  console.log("state", state);
}

/********************************************************** Modify number to correct format ***************************************************************************/
function modify_number(to_number) {
  to_number = to_number.replace(/-/g, "");
  to_number = to_number.split(".").join("");
  to_number = to_number.split("(").join("");
  to_number = to_number.split(")").join("");
  to_number = to_number.split(" ").join("");
  to_number = to_number.substr(to_number.length - 10);
  return to_number;
}

/********************************************************** Get identity and twilio token to start app ***************************************************************************/
function getIdentityAndToken() {
  chrome.storage.local.get(function (localStorage) {
    console.log("getIdentityAndToken "+state);
    checkLicenseExpiry();
    var time_value = new Date().getTime();
    if (localStorage["app_sid"] != undefined) {
      {
        var url = token_url;
        var identity = localStorage["identity"];
        var action = "register_client";
        var s = localStorage["sid"];
        var t = localStorage["authtoken"];
        var as = localStorage["app_sid"];
        if (localStorage["activate_code"] == "OfO7j") {
          identity = localStorage["identity"];
          s = "test_user";
          t = "test_user";
        }
        if (localStorage["registered"] == true) {
          action = "renewal";
        }

        fetch(url, {
          body: JSON.stringify({
            identity: identity,
            action: action,
            s: s,
            t: t,
            as: as,
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            chrome.storage.local.set({ registered: true });
            console.log("token fetched");
            if (result && result.status) {
              update_localstorage(result);
              chrome.storage.local.set({
                last_token_fetch: get_current_time(),
              });
            } else {
              show_view("log_div");
              update_log(
                "log",
                (result && result.message) ||
                  "Could not get a token from server. Check Twilio credentials."
              );
              console.log("Could not get a token from server!");
            }
            if (state == "") {
              state = "ready";
            }
            update_ui(state);
          });
      }
    } else {
      show_view("log_div");
      update_log("log", "Some credentials are missing.");
      chrome.storage.local.set({ app_sid: "" });
      chrome.storage.local.set({ registered: true });
      // setTimeout(function(){
      /*update_log("log","");
        hide_view("log_div");*/
      chrome.alarms.create("hide_view_log_div", { when: Date.now() + 2000 });
      // reset_and_reload();
      // },2000);
    }
  });
}

function checkAndGetToken() {
  console.log("checkAndGetToken executing.", token_requested);
  if (!token_requested || Date.now() - timstmp > 5000) {
    console.log("checkAndGetToken");
    timstmp = Date.now();
    token_requested = true;

    getIdentityAndToken();
  }
}

function update_localstorage(response) {
  var time = new Date().getTime();
  chrome.storage.local.set(
    {
      identity: response.identity,
      token: response.token,
      registered: true,
      expiry: 3540000 + time,
    },
    function (result) {
      //initialiseTwilio();call_tab_id
      // chrome.
    }
  );
  chrome.storage.local.get(function (localStorage) {
    // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
    //   message: "token_response",
    //   number: localStorage["twilio_number"],
    //   token: response.token,
    //   twiliocallislicensed: localStorage["twiliocallislicensed"],
    // });
    chrome.runtime.sendMessage({
      message: "token_response",
      number: localStorage["twilio_number"],
      token: response.token,
      twiliocallislicensed: localStorage["twiliocallislicensed"],
    });
  });

  /*localStorage["identity"] = response.identity;
    localStorage["token"]    = response.token;
    localStorage["registered"]=true;
    localStorage[""]   = 3540000 +time;*/
}

function checkTokenExpiry() {
  chrome.storage.local.get(function (localStorage) {
    var time = new Date().getTime();
    console.log("checking token expiry");
    if (
      (!(localStorage["expiry"] != undefined) &&
        localStorage["identity"] != undefined) ||
      time >= localStorage["expiry"]
    ) {
      checkAndGetToken();
      console.log("updating token");
    } else if (
      (localStorage["identity"] != undefined &&
        localStorage["token"] != undefined &&
        localStorage["sid"] != undefined &&
        localStorage["authtoken"] != undefined) ||
      localStorage["activate_code"] == "OfO7j"
    ) {
      console.log("initialiseTwilio");
      initialiseTwilio();
    } else {
      console.log("Nonde");
    }
  });
}

function checkLicenseExpiry() {
  console.log("checkLicenseExpiry");
  var time = new Date().getTime();
  console.log("checking license expiry");
  chrome.storage.local.get(function (localStorage) {
    if (time + 86400000 < localStorage["license_expiry"]) {
      chrome.storage.local.set({ license_expiry: time + 86400000 });
    }
    if (
      !localStorage["license_expiry"] != undefined ||
      time > localStorage["license_expiry"]
    ) {
      getLicense();
      console.log("updating license");
    }
  });
}
/********************************************************** Reset and reload app functions ***************************************************************************/
function reset_and_reload() {
  chrome.storage.local.get(["reloaded"], function (localStorage) {
    if (!localStorage["reloaded"] != undefined) {
      chrome.storage.local.set({ reloaded: true });
      reset_app();
      reload_app();
    } else {
      chrome.storage.local.remove(["reloaded"]);
    }
  });
}
function reset_app() {
  sendAnalyticsUsage("reset_app");
  console.log("app_reset");
  clear_register_variables();
  clear_settings_temp_variables();
  chrome.storage.local.remove([
    "show_settings",
    "call_forward",
    "forward_number",
    "token",
    "identity",
    "authtoken",
    "activate_code",
    "expiry",
    "callback_url",
    "domain_url",
    "api_key_1",
    "api_key_2",
    "agile_domain",
    "hubspot_portal_id",
    "salesforce_expires_on",
    "salesforce_access_token",
    "salesforce_refresh_token",
    "salesforce_instance_url",
    "client_id",
    "crm_type",
    "Customer_status",
    "presence_status",
    "setup_finished",
    "vm_greeting",
    "cid",
  ]);
  chrome.storage.local.set({
    hit_on_ring: true,
    enable_msg: "false",
    enable_vm: "false",
    click_to_sms: "false",
    click_to_call: "true",
    ask_user: "false",
    registered: false,
  });
  /*for (var key in localStorage){
      check_number(key)
  }*/
  incoming_name = "";
  incoming_number = "";
  outgoing_number = "";
  reniew_license = "go_reniew";
  call_hit_url = "";
  call_log_var = "";
  avl_num_list = "";
  insufficient = false;
  connected = true;
  recent_hit = false;
  state = "unregistered";
  // Twilio.Device.destroy();
  return;
}

function reload_app() {
  chrome.storage.local.get(function (localStorage) {
    if (
      localStorage["twiliocallislicensed"] == true ||
      localStorage["twiliocallislicensed"] == "true"
    ) {
      if (localStorage["registered"] == true) {
        checkAndGetToken();
      } else {
        state = "unregistered";
      }
    }
  });
  chrome.runtime.sendMessage({message:"reload_app"})
}

/********************************************************** Initialize twilio and call twilio app functions ***************************************************************************/

function initialiseTwilio() {
  // self.clients.matchAll().then(clients => {
  //    	clients.forEach(client => client.postMessage({type: "initialiseTwilio"}));
  // });
  if (state == "") state = "ready";
  update_ui(state);
}

function twilio_device_ready_state() {
  chrome.storage.local.get(function (localStorage) {
    if (
      localStorage["twiliocallislicensed"] == "true" ||
      localStorage["twiliocallislicensed"] == true
    ) {
      console.log("Twilio.Device.ready");
      if (connection != undefined && connection._status == "open") {
      } else {
        state = "ready";
      }
      client_online = true;
      update_ui(state);
      update_log("log", "");
      update_log("log_green", "");
      hide_view("log_div");
      hide_view("log_div_green");
      if (localStorage["identity"] != null)
        update_log("status", localStorage["identity"]);
      else update_log("status", "");
    } else {
      console.log("phone dialer not licensed.");
      // Twilio.Device.destroy();
    }
    token_requested = false;
  });
}
function twilio_device_error(error) {
  chrome.storage.local.get(function (localStorage) {
    console.log("Twilio.Device.error");
    console.log("Error: ", error);
    if (!error || !error.code) {
      show_view("log_div");
      update_log(
        "log",
        "Twilio error occurred. Please verify your Twilio credentials."
      );
      return;
    }
    if (error.code == "31201" || error.code == "31208" || error.code == "31401" || error.code == "31402") {
      show_view("log_div");
      update_log("log", error.message);
      update_user_action("permission", "no action");
      console.log("User_installed_app");
      window_open('/welcome/welcome.html');
    }
    if (
      error.code == "31204" ||
      error.code == "31202" ||
      error.code == "31205"
    ) {
      show_view("log_div");
      update_log("log", error.message);
      setTimeout(function () {
        token_requested = false;
        checkAndGetToken();
      }, 5000);
    }
    else if (error.code == "31200") {
      show_view("log_div");
      update_log("log", error.message);
      setTimeout(function () {
        reload_app();
      }, 5000);
    }
    else if (error.code == "31000" || error.code == "31009") {
      // Twilio.Device.setup(localStorage.token, {debug: true, region: "ie1" });
      show_view("log_div");
      update_log(
        "log",
        "Something went wrong.<br>Please check your Internet Connection."
      );
    }
    else{
      show_view("log_div");
      update_log("log", "Something went wrong.<br>Please check your Internet Connection.");
    }
    setTimeout(function () {
      update_log("log", "");
      hide_view("log_div");
    }, 2000);
    update_ui("ready");
  });
}
function twilio_device_connect_state(conn , call_type) {
  chrome.storage.local.get(function (localStorage) {
    console.log("Twilio.Device.connect", conn);
    connection = conn;
    if(call_type && call_type.aCustomParameter)
    {
      if (call_type.aCustomParameter == "voice_mail" || call_type.aCustomParameter=="voice_mail_vm" || call_type.aCustomParameter=="voice_mail_vm_custom" ) {
      if(call_type.aCustomParameter=="voice_mail_vm"){
        state = "general_settings";
      }
      else if(call_type.aCustomParameter=="voice_mail_vm_custom"){
        state="custom_general_settings";
      }
      else{
        state = "voice_mail_recording";
      }
      chrome.storage.local.set({ voicedrop_record: "true" });
      update_log("record_call_label", "00:00:00");
      seconds = 0;
      minutes = 0;
      hours = 0;
      setTimeout(add_vd, 1000);
      if (
        localStorage["Customer_status"] == "Activation_code" ||
        localStorage["Customer_status"] == "local_licensed"
      ) {
        enterprise_status = {
          status: "busy",
          timestamp: new Date().getTime(),
          client_name: localStorage["identity"],
          email_address: localStorage["usr_email"],
          Name: localStorage["Person_name"],
          FromNumber: "voice_mail_recording",
        };
        console.log("enterprise_status");
        addSyncMap(localStorage["identity"], enterprise_status);
      }
      }
    } else {
      console.log("connection stastus", conn._status);
      state = "dialing";
      chrome.storage.local.set({ state: state });

      if (outgoing_number != "") {
        update_log("call_label", "00:00:00");
        seconds = 0;
        minutes = 0;
        hours = 0;
        setTimeout(add, 1000);
      } else {
        update_log("call_label", "00:00:00");
        seconds = 0;
        minutes = 0;
        hours = 0;
        setTimeout(add, 1000);
      }
      if (call_hit_url != "" && outgoing_number == "") {
        // window.open(call_hit_url);
        console.log("call_hit_url --------------------------- ", call_hit_url);
        window_open(call_hit_url);
      } else {
        call_hit_url = "";
      }
    }
    update_ui(state);
  });
}

// Set call duration on a call
function timer() {
  if (outgoing_number != "" || incoming_number != "") {
    is_timer_running = setTimeout(add, 1000);
  }
}

function timer_vd() {
  chrome.storage.local.get(function (localStorage) {
    if (localStorage["voicedrop_record"] == "true") {
      setTimeout(add_vd, 1000);
    }
  });
}
function add() {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
    if (minutes >= 60) {
      minutes = 0;
      hours++;
    }
  }
  update_log(
    "call_label",
    (hours ? (hours > 9 ? hours : "0" + hours) : "00") +
      ":" +
      (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") +
      ":" +
      (seconds > 9 ? seconds : "0" + seconds)
  );
  timer();
}
function add_vd() {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
    if (minutes >= 60) {
      minutes = 0;
      hours++;
    }
  }
  update_log(
    "record_call_label",
    (hours ? (hours > 9 ? hours : "0" + hours) : "00") +
      ":" +
      (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") +
      ":" +
      (seconds > 9 ? seconds : "0" + seconds)
  );
  timer_vd();
}
function twilio_device_disconnect_state(conn, call_type) {
  chrome.storage.local.set({ outgoing_number: "" });
  chrome.storage.local.set({ incoming_number: "" });
  chrome.storage.local.get(function (localStorage) {
    connection = conn;
    enterprise_status = {
      status: "online",
      timestamp: new Date().getTime(),
      client_name: localStorage["identity"],
      email_address: localStorage["usr_email"],
      Name: localStorage["Person_name"],
    };
    addSyncMap(localStorage["identity"], enterprise_status);
    console.log("Twilio.Device.disconnect", conn);
    if (conn._direction == "OUTGOING" && call_type) {
      update_user_action(
        "dialing",
        "outgoing call , number: " + call_type.To
      );
      add_crm_notes(
        call_type.FromNUm,
        call_type.To,
        "Call",
        conn.parameters.CallSid,
        "Outbound"
      );
    }
    if(call_type && call_type.aCustomParameter){
      if (call_type.aCustomParameter == "voice_mail"  || call_type.aCustomParameter=="voice_mail_vm" || call_type.aCustomParameter=="voice_mail_vm_custom") {
      console.log("voice_mail recording response.");
      chrome.storage.local.set({ voicedrop_record: "false" });
      update_log("record_call_label", "");
      /*var settings = {
        method: "POST",
        body: JSON.stringify({uid:localStorage["unique_id"],time:call_type.time})
      }*/
      setTimeout(function(){
        fetch(
        fetch_last_voice_mail_record +
          "?uid=" +
          localStorage["unique_id"] +
          "&time=" +
          call_type.time +
          "&fetch_from=new"
        )
        .then((respons) => respons.json())
        .then((result) => {
          console.log("voice_mail_record_response", result["response"]);
          latest_record_url = "";
          if (result["response"] != "failed") {
            latest_record_url = result["response"];
            console.log(call_type.aCustomParameter);
            if(call_type.aCustomParameter=="voice_mail_vm"){
              change_audio_src(
                "recorded_voice_mail_audio_vm",
                "recorded_voice_mail_src_vm",
                result["response"]
              );
              show_view("play_record_audio_vm");
              chrome.storage.local.set({ recorded_vm: latest_record_url });
              set_voice_url(localStorage["from_number"],"settings");
            }
            else if(call_type.aCustomParameter=="voice_mail_vm_custom"){
              change_audio_src(
                "recorded_voice_mail_audio_vm_custom",
                "recorded_voice_mail_src_vm_custom",
                result["response"]
              );
              show_view("play_record_audio_vm_custom");
              chrome.storage.local.set({ recorded_vm: latest_record_url });
              set_voice_url(localStorage["from_number"],"custom_general_settings");
            }
            else{
              change_audio_src(
                "recorded_voice_mail_audio",
                "recorded_voice_mail_src",
                result["response"]
              );
              show_view("play_record_audio");
              show_view("save_audio");
              show_view("update_cancel_vd")
            }
          } 
          else{ 
            if(call_type.aCustomParameter=="voice_mail_vm"){
              state="general_settings";
            }
            else if(call_type.aCustomParameter=="voice_mail_vm_custom"){
              state="custom_general_settings";
            }
            else
              state = "ready";
          }
        })
        .catch(function (err) {
          console.log("err", err);
          state = "ready";
          update_ui(state);
          console.log("failed voice_mail_record_response", conn);
        });
      },2000);
      }
    } else {
      var callSid = conn.parameters.CallSid;
      if (incoming_name != "") {
        update_contact("null", incoming_name, callSid);
      }
      // if (conn._direction == "INCOMING") {
      //   update_user_action(
      //     "dialing",
      //     "incoming call , number: " + conn.parameters.From
      //   );
      // } else if (conn._direction == "OUTGOING") {
      //   update_user_action(
      //     "dialing",
      //     "outgoing call , number: " + call_type.To
      //   );
      // }
      incoming_number = "";
      outgoing_number = "";
      incoming_name = "";
      call_hit_url = "";
      if (Incall.length != 0 && auto_call == "unpaused") {
        console.log("from_call_auto")
        clearTimeout(is_timer_running);
        call(Incall[0], "from_call_auto");
        Incall.splice(0, 1);
        auto_dial_loop();
      }
      state = "ready";
      chrome.storage.local.set({ state: state });
      update_ui(state);
      update_log("call_label", "");
    }
  });
}
function twilio_device_offline_state(device) {
  console.log("Twilio.Device.offline");
  client_online = false;
  enterprise_status = {
    status: "offline",
    timestamp: new Date().getTime(),
    client_name: localStorage["identity"],
    email_address: localStorage["usr_email"],
    Name: localStorage["Person_name"],
  };
  addSyncMap(localStorage["identity"], enterprise_status);
  if (state != "unregistered") {
    show_view("log_div");
    update_log("log", "Client is offline.");
    update_log("status", "Client offline");
    setTimeout(function () {
      update_log("log", "");
      hide_view("log_div");
    }, 2000);
  }
  if (localStorage["twiliocallislicensed"] == "true") {
    checkTokenExpiry();
  }
}
function twilio_device_cancel_state(conn, call_type) {
  chrome.storage.local.set({ outgoing_number: "" });
  chrome.storage.local.set({ incoming_number: "" });
  chrome.storage.local.get(function (localStorage) {
    if (
      localStorage["Customer_status"] == "Activation_code" ||
      localStorage["Customer_status"] == "local_licensed"
    ) {
      enterprise_status = {
        status: "online",
        timestamp: new Date().getTime(),
        client_name: localStorage["identity"],
        email_address: localStorage["usr_email"],
        Name: localStorage["Person_name"],
      };
      addSyncMap(localStorage["identity"], enterprise_status);
    }
    console.log("Twilio.Device.cancel", conn);
    var from_number = conn.parameters.From.split("+");
    var to_number = from_number[3];
    from_ = from_number[1];
    console.log(from_, to_number, conn.parameters.From, from_number);
    if (conn._direction == "INCOMING") {
      update_user_action(
        "incoming",
        "incoming call , number: " + conn.parameters.From
      );
    } else if (conn._direction == "OUTGOING") {
      update_user_action(
        "dialing",
        "outgoing call , number: " + call_type.To
      );
    }
    var callSid = conn.parameters.CallSid;
    if (incoming_name != "") {
      update_contact("null", incoming_name, callSid);
    }
    times = 0;

    incoming_number = "";
    outgoing_number = "";
    incoming_name = "";
    call_hit_url = "";
    state = "ready";
    update_ui(state);
  });
}
function twilio_device_incoming_state(conn) {
  chrome.storage.local.get(function (localStorage) {
    if (localStorage["twiliocallislicensed"] == "true") {
      twilio_number = "";
      console.log("Twilio.Device.incoming");
      var in_call_sid = conn.parameters.CallSid;
      var id_from = conn.parameters.From;
      var client_name = "";
      console.log("connection  parameters:", conn.parameters);
      var first_string = id_from.substring(0, 1);
      var id_from = id_from.substring(2);
      console.log("first_string: "+first_string);
      console.log("id_from: "+id_from);
      if(first_string==1){
        update_span("suspected_spam","SUSPECTED SPAM")
      }
      if (/[a-zA-Z]/.test(id_from)) {
        var client = id_from.split(":");
        var client_name = client[1];
      }
      var f_pos = id_from.indexOf("+");
      if (f_pos == -1 || f_pos == 0) {
        var num1 = id_from;
        var index = null;
      } else {
        var index = id_from.slice(0, f_pos);
        var numbers = id_from.slice(f_pos);
        if (numbers.indexOf("++") > -1) {
          var f1_pos = numbers.indexOf("++");
          num1 = numbers.slice(0, f1_pos);
          twilio_number = numbers.slice(f1_pos + 1);
        } else {
          hide_view("caller_id_incoming");
          num1 = numbers;
        }
      }
      var numbers = num1;
      console.log(
        "incoming number:" + num1 + " and twilio_number",
        twilio_number
      );
      connection = conn;
      incoming_name = "";
      incoming_number = "";
      outgoing_number = "";
      state = "incoming";
      times = 300;
      if (index != null) update_contact(index, "", in_call_sid);
      check_call_hit(num1, "for_call");
      if (!/[a-zA-Z]/.test(num1)) {
        var date = new Date();
        var y = date.getFullYear();
        var m = date.getMonth() + 1;
        var d = date.getDate();
        var h = date.getHours();
        var min = date.getMinutes();
        if (min < 10) {
          min = "0" + min;
        }
        var date = "" + y + "-" + m + "-" + d;
        var time = h + ":" + min;
        setTimeout(function () {
          if (recent_hit) {
            console.log(
              "appending call_log for new incoming call with name:" +
                incoming_name
            );
            call_log_var +=
              "<div class='list-group-item log_item' val='" +
              num1 +
              "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
              incoming_name +
              "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
              date +
              "</font></div><div class='log_time'><font color='#C1C1C1'>" +
              time +
              "</font></div><div class='log_name'><font>" +
              num1 +
              "</font></div></div>" +
              call_log_var;
            update_log("recent_log", call_log_var);
          }
        }, 3000);
      }
      if (client_name != "") {
        incoming_number = client_name;
      } else {
        incoming_number = format_number(num1);
      }
      update_ui(state);
      flashBadge("Call", "1000");
      if (
        localStorage["Customer_status"] == "Activation_code" ||
        localStorage["Customer_status"] == "local_licensed"
      ) {
        enterprise_status = {
          status: "busy",
          timestamp: new Date().getTime(),
          client_name: localStorage["identity"],
          email_address: localStorage["usr_email"],
          Name: localStorage["Person_name"],
          FromNumber: num1,
          Tonumber: twilio_number,
          direction: "incoming",
        };
        addSyncMap(localStorage["identity"], enterprise_status);
      }
    } else {
      //conn.reject();
      //Twilio.Device.disconnectAll();
      if (
        localStorage["Customer_status"] == "Activation_code" ||
        localStorage["Customer_status"] == "local_licensed"
      ) {
        enterprise_status = {
          status: "online",
          timestamp: new Date().getTime(),
          client_name: localStorage["identity"],
          email_address: localStorage["usr_email"],
          Name: localStorage["Person_name"],
        };
        addSyncMap(localStorage["identity"], enterprise_status);
      }
    }
  });
}
/********************************************************** Send these functions to popup.js ***************************************************************************/
function get_time_difference() {
  var d = new Date();
  var n = -1 * d.getTimezoneOffset();
  return n;
}
function get_template_array() {
  chrome.storage.local.get(["saved_template"], function (localStorage) {
    if (localStorage["saved_template"] != undefined) {
      var temp_array = JSON.parse(localStorage.saved_template);
      return temp_array;
    } else {
      return [];
    }
  });
}

function get_show_numbers() {
  chrome.storage.local.get(function (localStorage) {
    var show_num_array = [];
    for (var key in localStorage) {
      if (!isNaN(key)) {
        show_num_array.push(localStorage[key]);
        if (key != localStorage[key]) show_num_array.push(key);
      }
    }
    return show_num_array;
  });
}
function get_number_from_name(name) {
  chrome.storage.local.get(function (localStorage) {
    var show_num_arr = [];
    var name_to_num = [];
    for (var key in localStorage) {
      if (!isNaN(key)) {
        if (localStorage[key] == name) {
          name_to_num.push(key);
        }
      }
    }
    return name_to_num;
  });
}

function check_num(key_value) {
  chrome.storage.local.get([key_value], function (localStorage) {
    if (!isNaN(key_value)) {
      return localStorage[key_value];
    }
  });
}

/********************************************************** Registering client ***************************************************************************/

function register_client(sid, token, client) {
  avl_twilio_numbers = [];
  update_user_action("unregistered", "registering client " + client);
  client_name = client;
  var timout = 0;
  console.log(
    "registering client with sid:" + sid + ",token:" + token,
    "client " + client_name
  );
  show_view("log_div_green");
  update_log("log_green", "registering client.");
  fetch(get_numbers, {
    body: JSON.stringify({ sid: sid, token: token }),
    method: "POST",
  })
    .then((respons) => respons.json())
    .then((result) => {
      if (result.error != "error") {
        clear_register_variables();
        avl_numbers = result.avl_numbers;
        for (key in avl_numbers) {
          update_log(
            "select_num",
            avl_numbers[0]["number"] +
              '<img src="img/drop_down.png" class=drop_down>'
          );
          if (avl_numbers.hasOwnProperty(key)) {
            if (avl_numbers[key]["verified"] == true) {
              avl_num_list +=
                "<div id='" +
                avl_numbers[key]["number"] +
                "_verified' class='user_phone_number'>" +
                avl_numbers[key]["number"] +
                " (Outbound only)</div>";
              avl_twilio_numbers.push(avl_numbers[key]["number"] + "_verified");
            } else {
              avl_num_list +=
                "<div id='" +
                avl_numbers[key]["number"] +
                "' class='user_phone_number'>" +
                avl_numbers[key]["number"] +
                "</div>";
              avl_twilio_numbers.push(avl_numbers[key]["number"]);
            }
          }
        }
        if (avl_num_list == "") {
          avl_num_list += "<div id=''>No number found</div>";
          insufficient = true;
        }
        if (client_name != "wwwww") {
          chrome.storage.local.set({
            sid: sid,
            authtoken: token,
            identity: client_name,
          });
        }
        state = "select_number";
        sendAnalyticsUsage("User_registered");
        update_ui(state);
      } else {
        hide_view("log_div_green");
        show_view("log_div");
        update_log("log", "Invalid sid or token.");
        timout = 1000;
      }
      chrome.alarms.create("hide_view_log_div_gr", {
        when: Date.now() + timout,
      });
    });
}

/********************************************************** Set voice url after registering client and set url for voicemail an call forwarding ***************************************************************************/

function set_voice_url(number = "", next_state) {
  chrome.storage.local.get(function (localStorage) {
    if (number == "") number = localStorage["twilio_number"];
    //
    console.log("next_state", next_state);
    if (!localStorage["app_sid"] != undefined) {
      var app_sid = "new_app";
    } else {
      var app_sid = localStorage["app_sid"];
    }
    chrome.storage.local.set({ twilio_number: number });
    get_corresponding_token(number, function (status, dialer_token) {
      if (status) {
        chrome.storage.local.set({ dialer_token: dialer_token });
      }
    });

    var sid = localStorage["sid"];
    var token = localStorage["authtoken"];
    var client = localStorage["identity"];
    console.log(localStorage["registered"]);
    if (
      localStorage["registered"] != "true" &&
      localStorage["registered"] != true
    ) {
      state = "select_number";
    }
    console.log(localStorage["identity"], "identity");
    if (
      localStorage["identity"] != undefined &&
      localStorage["identity"].trim() == "" &&
      state == "select_number"
    ) {
      console.log("Please enter client name.");
      show_view("client_name_div");
      show_view("log_div_green");
      update_log("log_green", "Please enter client name.");
      chrome.alarms.create("hide_view_log_div_gr", { when: Date.now() + 1000 });
    } else if (!/^\w+$/.test(localStorage["identity"])) {
      console.log(
        "Client name should not contain spaces <br> or special characters."
      );
      show_view("log_div_green");
      update_log(
        "log_green",
        "Client name should not contain spaces or special characters."
      );
      chrome.alarms.create("hide_view_log_div_gr", { when: Date.now() + 1000 });
    } else {
      if (localStorage["verified_number"] === "false") {
        if (localStorage["change_inbound_number"] === "true") {
          update_user_action(
            "select_number",
            "selected default number " + number
          );
          var timout = 0;
          if (
            localStorage["enable_vm"] === "false" ||
            localStorage["enable_vm"] == null
          ) {
            console.log("vm_greeting", localStorage["vm_greeting"]);
            // show_view("log_div_green");
            if (next_state == "ask_url") {
              update_log("log_green", "setting default number.");
            } else {
            }
            var forward_number = "";
            console.log("----call forward----", localStorage["call_forward"]);
            if (
              localStorage["call_forward"] === "false" ||
              localStorage["call_forward"] == null
            ) {
              forward_number = "disable";
            } else forward_number = localStorage["forward_number"];
            console.log("forward_number", forward_number);
            fetch(set_url, {
              body: JSON.stringify({
                sid: sid,
                token: token,
                number: number,
                identity: client,
                app_sid: app_sid,
                forward_number: forward_number,
              }),
              method: "POST",
            })
              .then((respons) => respons.json())
              .then((res) => {
                if (!localStorage["app_sid"] != undefined) {
                  sendAnalyticsUsage("selected_number");
                }
                if (res.status == "success") {
                  chrome.storage.local.set({
                    twilio_number: number,
                    app_sid: res.app_sid,
                  });
                  console.log("activate_code", localStorage["activate_code"]);
                  if (localStorage["activate_code"] != undefined) {
                    if (
                      localStorage["registered"] == true ||
                      localStorage["registered"] == "true"
                    ) {
                      state = "settings";
                      if (back_from_cid == "from_ready") {
                        state = "ready";
                      }
                      update_ui(state);
                    } else {
                      update_ui(state);
                    }
                    getIdentityAndToken();
                  } else if (next_state == "ask_url") {
                    chrome.storage.local.set({ twilio_number: number });
                    // localStorage["twilio_number"]=number;
                    state = "ask_url";
                    update_ui(state);
                    update_log("log_green", "default number set.");
                  } else if (next_state == "ready") {
                    getIdentityAndToken();
                  } else if (back_from_cid == "from_ready") {
                    state = "ready";
                  } else {
                    sendAnalyticsUsage("Change_number_setting_inbound_url");
                    state = "settings";
                    console.log("state", state);
                    update_ui(state);
                    update_call_log();
                    update_log("log_green", "General settings are Updated.");
                  }
                  update_log("status", client);
                } else {
                  console.log("voice url setting failed. without greeting");
                  hide_view("log_div_green");
                  show_view("log_div");
                  update_log("log", "Failed to set default number.");
                  timout = 2000;
                }
                chrome.alarms.create("hide_view_log_div_gr", {
                  when: Date.now() + timout,
                });
              });
          }
          else if(localStorage["enable_vm"] === "true" && localStorage["recorded_audio_vm"]=="true"){
            fetch(set_url, {
              body: JSON.stringify({
                sid: sid,
                token: token,
                number: number,
                identity: client,
                recorded_vm: localStorage["recorded_vm"],
                app_sid: app_sid,
              }),
              method: "POST",
            })
              .then((respons) => respons.json())
              .then((res) => {
                if (res.status == "success") {
                  if (number != "")
                    chrome.storage.local.set({
                      twilio_number: number,
                      app_sid: res.app_sid,
                    });
                  update_log("log_green", "voicemail recording is set.");
                  state = "settings";
                  console.log("next_state", next_state);
                  if (back_from_cid == "from_ready") {
                    state = "ready";
                  }
                  console.log("state", state);
                  update_ui(state);
                  update_call_log();
                  update_log("status", client);
                  if (localStorage["activate_code"] != undefined) {
                    if (
                      localStorage["registered"] == true ||
                      localStorage["registered"] == "true"
                    ) {
                      state = "settings";
                      if (back_from_cid == "from_ready") {
                        state = "ready";
                      }
                      update_ui(state);
                    } else {
                      update_ui(state);
                    }
                    getIdentityAndToken();
                  }
                } else {
                  console.log(" setting failed. with recording");
                  hide_view("log_div_green");
                  show_view("log_div");
                  update_log("log", "Failed to set general setting.");
                  timout = 2000;
                }
                chrome.alarms.create("hide_view_log_div_gr", {
                  when: Date.now() + timout,
                });
              });
          }
           else {
            var greeting = "";
            if (
              localStorage["vm_greeting"] == "" ||
              localStorage["vm_greeting"] === null ||
              localStorage["vm_greeting"] == undefined
            ) {
              greeting = "leave+voicemail+after+the+beep";
            } else {
              greeting = localStorage["vm_greeting"];
            }
            console.log("vm_greeting", greeting);
            fetch(set_url, {
              body: JSON.stringify({
                sid: sid,
                token: token,
                number: number,
                identity: client,
                greeting: greeting,
                app_sid: app_sid,
              }),
              method: "POST",
            })
              .then((respons) => respons.json())
              .then((res) => {
                if (res.status == "success") {
                  if (number != "")
                    chrome.storage.local.set({
                      twilio_number: number,
                      app_sid: res.app_sid,
                    });
                  // localStorage["app_sid"]=res[1];
                  update_log("log_green", "voicemail greeting is set.");
                  state = "settings";
                  console.log("next_state", next_state);
                  if (
                    next_state == "ready" ||
                    localStorage["registered"] != "true"
                  ) {
                    // getIdentityAndToken();
                  }
                  if (back_from_cid == "from_ready") {
                    state = "ready";
                  }
                  if (
                    localStorage["activate_code"] != undefined &&
                    localStorage["activate_code"] !== "OfO7j"
                  ) {
                    // getIdentityAndToken();
                  }
                  console.log("state", state);
                  update_ui(state);
                  update_call_log();
                  update_log("status", client);
                  if (localStorage["activate_code"] != undefined) {
                    if (
                      localStorage["registered"] == true ||
                      localStorage["registered"] == "true"
                    ) {
                      state = "settings";
                      if (back_from_cid == "from_ready") {
                        state = "ready";
                      }
                      update_ui(state);
                    } else {
                      update_ui(state);
                    }
                    getIdentityAndToken();
                  }
                } else {
                  console.log(" setting failed. with greeting");
                  hide_view("log_div_green");
                  show_view("log_div");
                  update_log("log", "Failed to set general setting.");
                  timout = 2000;
                }
                chrome.alarms.create("hide_view_log_div_gr", {
                  when: Date.now() + timout,
                });
              });
          }
        } else {
          if (
            localStorage["activate_code"] != undefined &&
            state == "select_number"
          ) {
            state = "ready";
            chrome.storage.local.set({ registered: true });
          } else if (state == "select_number") {
            fetch(set_url, {
              body: JSON.stringify({
                sid: sid,
                token: token,
                number: number,
                identity: client,
                app_sid: app_sid,
                action: "verified_callerid",
              }),
              method: "POST",
            })
              .then((respons) => respons.json())
              .then((res) => {
                if (res.status == "success") {
                  chrome.storage.local.set({
                      app_sid: res.app_sid,
                    });
                  state = "ask_url";
                  update_ui(state);
                }
              });
            state = "ask_url";
          } else if (back_from_cid == "from_ready") {
            state = "ready";
          } else state = "settings";
          update_ui(state);
          chrome.storage.local.set({ twilio_number: number });
          update_call_log();
          sendAnalyticsUsage("Change_number_Not_setting_inbound_url");
        }
      } else {
        if (
          localStorage["activate_code"] != undefined &&
          state == "select_number"
        ) {
          state = "ready";
          chrome.storage.local.set({ registered: true });
          getIdentityAndToken();
        } else if (state == "select_number") {
          fetch(set_url, {
            body: JSON.stringify({
              sid: sid,
              token: token,
              number: number,
              identity: client,
              app_sid: app_sid,
              action: "verified_callerid",
            }),
            method: "POST",
          })
            .then((respons) => respons.json())
            .then((res) => {
              if (res.status == "success") {
                chrome.storage.local.set({ app_sid: res.app_sid });
                state = "ask_url";
                update_ui(state);
                getIdentityAndToken();
              }
            });
          state = "ask_url";
        } else if (back_from_cid == "from_ready") {
          state = "ready";
        } else state = "settings";
        update_ui(state);
        chrome.storage.local.set({ twilio_number: number });
        update_call_log();
        sendAnalyticsUsage("Change_number_Not_setting_inbound_url");
      }
    }
  });
}

function get_corresponding_token(number, cb) {
  chrome.storage.local.get(function (localStorage) {
    fetch(create_token_for_dialer, {
      body: JSON.stringify({
        sid: localStorage["sid"],
        token: localStorage["authtoken"],
        number: number,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((res) => {
        if (res["status"]) {
          cb(true, res["token"]);
        } else {
          cb(false, "error");
          console.log("Error", res["error"]);
        }
      });
  });
}

/********************************************************** Set general settings during setup and normal settings ***************************************************************************/
function cid_inbound_enable(checked) {
  if (checked == "checked") {
    chrome.storage.local.set({ change_inbound_number: "true" });
  } else {
    chrome.storage.local.set({ change_inbound_number: "false" });
  }
}
function skip_callback_url() {
  sendAnalyticsUsage("Skip_selecting_crm");
  state = "ask_general";
  update_ui(state);
  update_user_action("ask_url", "skipping crm option");
}
function skip_callback_general() {
  sendAnalyticsUsage("Skip_general_action");
  hit_on_ring_change("unchecked");
  enable_mesg("unchecked");
  enable_VM("unchecked");
  update_user_action("ask_url", "skipping general option");
  show_view("log_div_green");
  update_log("log_green", "Getting ready.");
  clear_settings_temp_variables();
  getIdentityAndToken();
  sendAnalyticsUsage("User_ready");
}
function set_state_page() {
  state_inside = "open_crm_settings";
  update_ui(state);
  show_view("zoho_set_up");
  hide_view("crm_5");
}
function update_CRM(
  crm_type,
  domain_url,
  first_param,
  second_param,
  third_param,
  fourth_param,
  update_or_set
) {
  save_crm_to_database(
    crm_type,
    domain_url,
    first_param,
    second_param,
    third_param,
    fourth_param,
    update_or_set
  );
  clear_settings_temp_variables();
  chrome.storage.local.set({ crm_type: crm_type });
  chrome.storage.local.remove([
    "callback_url",
    "domain_url",
    "notes_url",
    "api_key_1",
    "api_key_2",
    "zendesk_password",
    "zendesk_email_add",
    "podio_access_token",
    "podio_refresh_token",
    "api_key_8",
    "zoho_refresh_token",
    "dynamic_access_token",
    "dynamic_refresh_token",
    "podio_app_id",
    "api_key_11",
    "api_key_11",
    "agile_domain",
    "hubspot_portal_id",
    "dynamic_app_id",
    "zoho_org_id",
    "sugar_uname",
    "sugar_psw",
    "salesforce_expires_on",
    "salesforce_access_token",
    "salesforce_refresh_token",
    "salesforce_instance_url",
    "client_id",
    "Customer_status",
    "presence_status",
    "setup_finished",
    "vm_greeting",
    "cid",
  ]);
  for (var key in localStorage) {
    check_number(key);
  }
  numbers_array = [];
  console.log(crm_type);
  switch (crm_type) {
    case "nil":
      if (first_param != "") {
        chrome.storage.local.set({ callback_url: first_param });
      }
      if (second_param != "") {
        chrome.storage.local.set({ notes_url: second_param });
      }
      chrome.storage.local.get(function (localStorage) {
        console.log(localStorage["notes_url"]);
      });

      sendAnalyticsUsage("Manual_domain" + domain_url);
      break;
    case "1":
      chrome.storage.local.set({ api_key_1: btoa(first_param) });
      sendAnalyticsUsage("Insightly_crm");
      break;
    case "2":
      chrome.storage.local.set({
        api_key_2: btoa(first_param),
        agile_domain: second_param,
      });
      sendAnalyticsUsage("Agile_crm");
      break;
    case "3":
      chrome.storage.local.set({ hubspot_portal_id: first_param });
      window_open(
        "https://app.hubspot.com/oauth/authorize?client_id=6400c474-f38b-485b-ba2f-ef478df235c5&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/hubspot_access_token.php&scope=crm.objects.contacts.read%20crm.objects.contacts.write%20crm.schemas.contacts.read%20crm.objects.owners.read"
      );
      sendAnalyticsUsage("Hubspot_crm");
      break;
    case "4":
      chrome.storage.local.set({ salesforce_owner_id: first_param });
      window_open(
        "https://login.salesforce.com/services/oauth2/authorize?response_type=code&client_id=3MVG9KsVczVNcM8w8dC6ooxPNHx1fYG2fAKk3tG.T_qnbSkIR.ATvjp52_cCM58iacZHhAzM.KU9GjsC93sNZ&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Ftwilio_call_ext_server%2Fsalesforce_oauth.php"
      );
      sendAnalyticsUsage("Salesforce_crm");
      break;
    case "5":
      if (first_param !== null) {
        chrome.storage.local.set({
          zoho_portal_name: first_param,
          zoho_org_id: second_param,
        });
      }
      window_open(
        "https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.READ,ZohoCRM.modules.WRITE&client_id=" +
          zoho_client_id +
          "&response_type=code&access_type=offline&redirect_uri=" +
          get_zoho_access_token_url +
          "&prompt=consent"
      );
      sendAnalyticsUsage("Zoho_crm");
      break;
    case "6":
      chrome.storage.local.set({ dynamic_app_id: first_param });
      window_open(
        "https://login.microsoftonline.com/common/oauth2/authorize?response_type=code&client_id=2f786559-7f7b-447a-a38b-c6d64c343952&resource=https://" +
          domain_url +
          "/&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/dynamic_crm_api.php"
      );
      sendAnalyticsUsage("Dynamic_crm");
      break;
    case "7":
      chrome.storage.local.set({
        sugar_uname: first_param,
        sugar_psw: second_param,
      });
      get_sugar_crm_token(domain_url, first_param, second_param);
      sendAnalyticsUsage("Sugar_crm");
      break;
    case "8":
      chrome.storage.local.set({ api_key_8: first_param });
      sendAnalyticsUsage("Freshsales_crm");
      break;
    case "9":
      chrome.storage.local.set({ podio_app_id: first_param });
      window_open(
        "https://podio.com/oauth/authorize?client_id=auto-dialer-q3157z&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/podio_access_token.php&scope=SCOPE_STRING"
      );
      sendAnalyticsUsage("Podio_crm");
      break;
    case "10":
      chrome.storage.local.set({
        zendesk_email_add: first_param,
        zendesk_password: second_param,
      });
      sendAnalyticsUsage("Zendesk");
      break;
    case "11":
      chrome.storage.local.set({ api_key_11: first_param });
      sendAnalyticsUsage("Followupboss");
      break;
    case "12":
      chrome.storage.local.set({ api_key_12: first_param });
      sendAnalyticsUsage("Pipedrive");
      break;
    case "13":
      chrome.storage.local.set({ api_key_13: first_param });
      sendAnalyticsUsage("Monday");
      break;
    default:
      break;
  }
  if (domain_url != "") {
    chrome.storage.local.set({ domain_url: domain_url });
  }
  if (update_or_set == "update") {
    state = "settings";
    update_ui(state);
  } else if (update_or_set == "update_now") {
  } else {
    state = "ask_general";
    update_ui(state);
    update_user_action("ask_url", "setting crm :" + crm_type);
  }
}

function save_crm_to_database(
  crm_type,
  domain_url,
  first_param,
  second_param,
  third_param,
  fourth_param,
  update_or_set
) {
  chrome.storage.local.get(function (localStorage) {
    fetch(save_crm_to_database_url, {
      body: JSON.stringify({
        sid: localStorage["sid"],
        crm_type: crm_type,
        domain_url: domain_url,
        first_param: first_param,
        second_param: second_param,
        third_param: third_param,
        fourth_param: fourth_param,
        update_crm_notes: localStorage["crm_write_notes"],
        app_sid: app_sid,
        action: "insert_crm",
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((res) => {});
  });
}

function update_general(
  checked,
  enable_msg,
  enable_vm,
  greeting,
  click_to_call,
  click_to_sms,
  ask_user,
  update_or_set
) {
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    hit_on_ring_change(checked);
    enable_mesg(enable_msg);
    if (greeting == "") {
      greeting = "";
    }
    enable_VM(enable_vm, greeting);
    click_to_tag(click_to_call, click_to_sms, ask_user);
    if (update_or_set == "update") {
      state = "ready";
      update_ui(state);
      set_voice_url(localStorage["twilio_number"], state);
    } else {
      update_user_action("ask_url", "general enable_msg: " + enable_msg);
      show_view("log_div_green");
      update_log("log_green", "Getting ready.");
      chrome.storage.local.set({
        registered: "true",
      });
      state = "ready";
      update_ui(state);
      set_voice_url(localStorage["twilio_number"], state);
      getIdentityAndToken();
      sendAnalyticsUsage("User_ready");
    }
  });
}
function click_to_tag(click_to_call, click_to_sms, ask_user) {
  if (click_to_call == "checked") {
    chrome.storage.local.set({
      click_to_call: "true",
      click_to_sms: "false",
      ask_user: "false",
    });
  } else if (click_to_sms == "checked") {
    chrome.storage.local.set({
      click_to_call: "false",
      click_to_sms: "true",
      ask_user: "false",
    });
  } else if (ask_user == "checked") {
    chrome.storage.local.set({
      click_to_call: "false",
      click_to_sms: "false",
      ask_user: "true",
    });
  }
}

/****************************************************Clear variables after setup *****************************************************/
function clear_settings_temp_variables() {
  temp_api_key_1 = "";
  temp_agile_domain = "";
  temp_api_key_2_usr = "";
  temp_api_key_2_key = "";
  temp_api_key_3 = "";
  temp_zoho_usr = "";
  temp_zoho_pwd = "";
  temp_callback_url = "";
  temp_domain_url = "";
  temp_notes_url = "";
}

function clear_register_variables() {
  temp_token = "";
  temp_sid = "";
  temp_client = "";
}

/****************************************************Call histtory or recents *****************************************************/

function get_call_log() {
  chrome.storage.local.get(["registered"], function (localStorage) {
    sendAnalyticsUsage("Call_logs");
    if (localStorage["registered"]) {
      if (connected) {
        update_call_log();
      }
    }
    update_ui("call_log");
  });
}
function update_call_log() {
  chrome.storage.local.get(function (localStorage) {
    fetch(call_log_url, {
      body: JSON.stringify({ token: localStorage.dialer_token }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((log_result) => {
        console.log(localStorage["crm_type"]);
        call_log_var = "";
        var log_res = log_result.result;
        if (log_res) {
          connected = false;
          recent_hit = true;
          for (key in log_res) {
            if (log_res.hasOwnProperty(key)) {
              var inner_log = log_res[key];
              var duration = inner_log["duration"];
              duration = secondsToHms(duration);
              var formattedTime = convert_timestamp(inner_log["timestamp"]);
              var date = formattedTime.split(" ");
              var time = date[1];
              date = date[0];
              var contact_name = inner_log["name"];
              var origin='';
              if(inner_log['origin']=="normal_call"){
                origin='NORMAL CALL';
              }
              else if(inner_log['origin']=="autodial")
                origin='AUTODIAL';
              else
                origin="CLICKED CALL"
              if(inner_log["spam"]=="block"){
                var spam_message="BLOCKED";
              }
              else if(inner_log["spam"]=="spam"){
                spam_message="SUSPECTED SPAM";
              }
              else{
                spam_message='null';
              }
              if (contact_name == null) contact_name = "";
              if (
                inner_log["url"] != null &&
                inner_log["url"].indexOf("http") > -1 && localStorage["activate_code"] != null
              )
                var audio =
                  '<audio controls controlsList = "nodownload" id="call_record_audio" ><source src="' +
                  inner_log["url"] +
                  '" /></audio></span>';
              else var audio = "";
              if (
                localStorage["crm_type"] == "select" ||
                localStorage["crm_type"] == "" ||
                localStorage["crm_type"] == undefined
              ) {
                if (inner_log["direction"] == "in") {
                  if (duration == "00:00:00") {
                    if (contact_name == "" && spam_message=='BLOCKED')
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        inner_log["Number"] +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message'>"+spam_message+"</div><div class='unblock' id= 'vm" +inner_log["Number"] +"'>UNBLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                    else if (contact_name == "" && spam_message=='SUSPECTED SPAM')
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        inner_log["Number"] +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message'>"+spam_message+"</div><div class='block1' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                    else if(contact_name == "" )
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        inner_log["Number"] +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='block3' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                    else if(spam_message=='BLOCKED')
                    {
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message'>"+spam_message+"</div><div class='unblock' id= 'vm" +inner_log["Number"] +"'>UNBLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                      }
                      else if(spam_message=='SUSPECTED SPAM')
                      {
                        if (contact_name.length > 15)
                          contact_name = contact_name.substr(0, 12) + "...";
                        call_log_var +=
                          "<div class='list-group-item log_item' val='" +
                          inner_log["Number"] +
                          "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                          contact_name +
                          "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                          date +
                          "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                          time +
                          "</font></div><div class='log_name'><font>" +
                          inner_log["Number"] +
                          "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message'>"+spam_message+"</div><div class='block1' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in_spam'>" +
                          audio +
                          "</div>";
                        }
                    else {
                      console.log("contact length", contact_name.length);
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><img class='log_dir' src='img/missed-call.png' height='21px' width = '21px' ><div class='block3' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                    }
                  } else {
                    if(contact_name == ""){
                        call_log_var +=
                          "<div class='list-group-item log_item' val='" +
                          inner_log["Number"] +
                          "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                          inner_log["Number"] +
                          "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                          date +
                          "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                          time +
                          "</font></div><div class='log_name'><font>" +
                          contact_name +
                          "</font></div><div class='log_duration_in'>" +
                          duration +
                          "</div><img class='log_dir_in' src='img/incoming.png' height='21px' width = '21px' ><div class='block1' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                          audio +
                          "</div>";
                        }
                    else {
                      console.log("contact length", contact_name.length);
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><div class='log_duration_in'>" +
                        duration +
                        "</div><img class='log_dir_in' src='img/incoming.png' height='21px' width = '21px' ><div class='block1' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                    }
                  }
                } else {
                  if (contact_name == "")
                    call_log_var +=
                      "<div class='list-group-item log_item' val='" +
                      inner_log["Number"] +
                      "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                      inner_log["Number"] +
                      "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                      date +
                      "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                      time +
                      "</font></div><div class='log_name'><font>" +
                      contact_name +
                      "</font></div><img class='log_dir_out' src='img/outgoing.png' height='21px' width = '21px' ><div class='log_duration_out'>" +
                      duration +
                      "</div><div class='origin'>"+origin+
                      "</div><span class='audio_span_out'>" +
                      audio +
                      "</div>";
                  else {
                    if (contact_name.length > 15)
                      contact_name = contact_name.substr(0, 12) + "...";
                    call_log_var +=
                      "<div class='list-group-item log_item' val='" +
                      inner_log["Number"] +
                      "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                      contact_name +
                      "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                      date +
                      "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                      time +
                      "</font></div><div class='log_name'><font>" +
                      inner_log["Number"] +
                      "</font></div><img class='log_dir_out' src='img/outgoing.png' height='21px' width = '21px' ><div class='log_duration_out'>" +
                      duration +
                      "</div><div class='origin'>"+origin+
                      "</div><span class='audio_span_out'>" +
                      audio +
                      "</div>";
                  }
                }
              } else {
                number = inner_log["Number"];
                var number_10 = "";
                if (number.length <= 12 || number.length >= 10) {
                  number_10 = number.substr(number.length - 10);
                }
                if (localStorage[number_10] != undefined) {
                  var name = localStorage[number_10];
                } else {
                  var name = inner_log["Number"];
                }
                if (inner_log["direction"] == "in") {
                  if (duration == "00:00:00") {
                    if (contact_name == "" && spam_message=='BLOCKED') {
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message_crm'>"+spam_message+"</div><div class='unblock_crm'id= 'vm" +inner_log["Number"] +"'>UNBLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                    }
                    else if (contact_name == "" && spam_message=='SUSPECTED SPAM') {
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message_crm'>"+spam_message+"</div><div class='block1_crm'id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                     }
                      else if (contact_name == "") {
                        call_log_var +=
                          "<div class='list-group-item log_item' val='" +
                          inner_log["Number"] +
                          "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                          name +
                          "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                          date +
                          "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                          time +
                          "</font></div><div class='log_name'><font>" +
                          contact_name +
                          "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                          inner_log["Number"] +
                          "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='block2_crm' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                          audio +
                          "</div>";
                      }    
                    else if (spam_message=='BLOCKED'){
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message_crm'>"+spam_message+"</div><div class='unblock_crm'id= 'vm" +inner_log["Number"] +"'>UNBLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                    }    
                    else if (spam_message=='SUSPECTED SPAM'){
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='spam_message_png' src='img/spam_message.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='spam_message_crm'>"+spam_message+"</div><div class='block1_crm'id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in_spam'>" +
                        audio +
                        "</div>";
                    }               
                    else {
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><img class='log_dir_crm' src='img/missed-call.png' height='21px' width = '21px' ><div class='block2_crm' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                    }
                  } else {
                    if (contact_name == "") {
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        contact_name +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><div class='log_duration_in_crm' >" +
                        duration +
                        "</div><img class='log_dir_in_crm' src='img/incoming.png' height='21px' width = '21px' ><div class='block1_crm' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                      } 
                     else {
                      if (contact_name.length > 15)
                        contact_name = contact_name.substr(0, 12) + "...";
                      call_log_var +=
                        "<div class='list-group-item log_item' val='" +
                        inner_log["Number"] +
                        "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                        contact_name +
                        "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                        date +
                        "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                        time +
                        "</font></div><div class='log_name'><font>" +
                        inner_log["Number"] +
                        "</font></div><div class = 'open_crm_inlog_in' id= 'vm" +
                        inner_log["Number"] +
                        "'><img src = 'img/crm.png'></div><div class='log_duration_in_crm'>" +
                        duration +
                        "</div><img class='log_dir_in_crm' src='img/incoming.png' height='21px' width = '21px' ><div class='block1_crm' id= 'vm" +inner_log["Number"] +"'>BLOCK</div><span class='audio_span_in'>" +
                        audio +
                        "</div>";
                    }
                  }
                } else {
                  if (contact_name == "") {
                    call_log_var +=
                      "<div class='list-group-item log_item' val='" +
                      inner_log["Number"] +
                      "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                      name +
                      "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                      date +
                      "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                      time +
                      "</font></div><div class='log_name'><font>" +
                      contact_name +
                      "</font></div><img class='log_dir_out_crm' src='img/outgoing.png' height='21px' width = '21px' ><div class = 'open_crm_inlog_out' id= 'vm" +
                      inner_log["Number"] +
                      "'><img src = 'img/crm.png'></div><div class='log_duration_out_crm' >" +
                      duration +
                      "</div><div class='origin_crm'>"+origin+
                      "</div><span class='audio_span_out' >" +
                      audio +
                      "</div>";
                  } else {
                    if (contact_name.length > 15)
                      contact_name = contact_name.substr(0, 12) + "...";
                    call_log_var +=
                      "<div class='list-group-item log_item' val='" +
                      inner_log["Number"] +
                      "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
                      contact_name +
                      "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
                      date +
                      "</font></div><div class='log_time'><font color='#C1C1C1'>" +
                      time +
                      "</font></div><div class='log_name'><font>" +
                      inner_log["Number"] +
                      "</font></div><img class='log_dir_out_crm' src='img/outgoing.png' height='21px' width = '21px' ><div class = 'open_crm_inlog_out' id= 'vm" +
                      inner_log["Number"] +
                      "'><img src = 'img/crm.png'></div><div class='log_duration_out_crm'>" +
                      duration +
                      "</div><div class='origin_crm'>"+origin+
                      "</div><span class='audio_span_out' >" +
                      audio +"</div>";
                  }
                }
                //});
              }
            }
          }
          update_log("recent_log", call_log_var);
        } else {
          var log_var =
            "<div class='list-group-item log_item' val=''><font size='3px' class='log_num'>No recent log found.</font></div>";
          update_log("recent_log", log_var);
        }
      });
  });
}

function secondsToHms(d) {
  d = Number(d);
  var h = Math.floor(d / 3600);
  var m = Math.floor((d % 3600) / 60);
  var s = Math.floor((d % 3600) % 60);

  var hDisplay = h > 0 ? (h > 9 ? h + ":" : "0" + h + ":") : "00:";
  var mDisplay = m > 0 ? (m > 9 ? m + ":" : "0" + m + ":") : "00:";
  var sDisplay = s > 0 ? (s > 9 ? s : "0" + s) : "00";

  return hDisplay + mDisplay + sDisplay;
}

/****************************************************Accept incoming call *****************************************************/
function takeCall() {
  sendAnalyticsUsage("Incoming_call_accept");
  times = 0;
  update_value("phone_number", "");
  // connection.accept();
  chrome.storage.local.get(["call_tab_id"], function (localStorage) {
    // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
    //   message: "takeCall",
    //   conn: connection,
    // });
    chrome.runtime.sendMessage({
      message: "takeCall",
      conn: connection,
    });
  });
}

/****************************************************Make outgoing call *****************************************************/
function call(to_number, from_hangup) {
  chrome.storage.local.get(function (localStorage) {
    chrome.runtime.sendMessage({
      message: "disconnect_all",
    });
    Last_call_number = to_number;
    if (localStorage.twiliocallislicensed == "true") {
      console.log("call goes");
      var invalid = /[() |-]+/g;
      incoming_number = "";
      outgoing_number = "";
      incoming_name = "";

      if (from_hangup.indexOf("*") > -1 && isNaN(localStorage[from_hangup])) {
        outgoing_number = from_hangup;
        var to_param = from_hangup.substring(2, from_hangup.length);
        console.log("from_hangup", from_hangup);
        var params = {
          Url: to_number,
          FromNUm: localStorage["twilio_number"],
          shortcut_key: from_hangup,
          To: to_param,
          AccountSid: localStorage["sid"],
          App_sid: localStorage["app_sid"],
          bCustomParameter: number
        };
        console.log("params", params);
        number=to_number;
      } else {
        var number = to_number.replace(invalid, "");
        number = number.replace(/\./g, "");
        number=number.replace(/[\u202A-\u202E\u200B-\u200F\u2060-\u2064]/g, '');
        console.log("calling ", number);
        outgoing_number = format_number(number);
        console.log("outgoing number set:" + number);
        if (
          localStorage["activate_code"] != undefined &&
          localStorage["activate_code"] == "OfO7j"
        ) {
          var params = {
            To: number,
            FromNUm: localStorage["twilio_number"],
            AccountSid: localStorage["sid"],
            test_user: "test_user",
            email: localStorage["usr_email"],
            unique_id: localStorage["unique_id"],
            bCustomParameter: number
          };
        } else {
          if(from_hangup=="from_call_auto"){
            var params = {
              To: number,
              FromNUm: localStorage["twilio_number"],
              AccountSid: localStorage["sid"],
              origin:"autodial",
              bCustomParameter: number
            };
          }
          else if(from_hangup=="from_call_click"){
            var params = {
              To: number,
              FromNUm: localStorage["twilio_number"],
              AccountSid: localStorage["sid"],
              origin:"clicktocall",
              bCustomParameter: number
            };
          }
          else{
            var params = {
              To: number,
              FromNUm: localStorage["twilio_number"],
              AccountSid: localStorage["sid"],
              origin:"normal_call",
              bCustomParameter: number
            };
          }
        }
        console.log("number", number);
        if (!/[a-zA-Z]/.test(number)) {
          var date = new Date();
          var y = date.getFullYear();
          var m = date.getMonth() + 1;
          var d = date.getDate();
          var h = date.getHours();
          var min = date.getMinutes();
          if (min < 10) {
            min = "0" + min;
          }
          var date = "" + y + "-" + m + "-" + d;
          var time = "" + h + ":" + min;
        }
      }
      if (recent_hit) {
        if (incoming_name != "")
          call_log_var =
            "<div class='list-group-item log_item' val='" +
            number +
            "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
            incoming_name +
            "</b></font></div><div class='log_date' ><font color='#C1C1C1'>" +
            date +
            "</font></div><div class='log_time'><font color='#C1C1C1' style='top:19px;'>" +
            time +
            "</font></div><div class='log_name'><font>" +
            number +
            "</font></div><img class='log_dir_out' src='img/outgoing.png' height='21px' width = '21px' ></div>" +
            call_log_var;
        else
          call_log_var =
            "<div class='list-group-item log_item' val='" +
            number +
            "'><img class='user_png' src='img/user.png'><div class='log_num'><font size='2px' ><b>" +
            number +
            "</b></font></div><div class='log_date'><font color='#C1C1C1'>" +
            date +
            "</font></div><div class='log_time'><font color='#C1C1C1' style='top:19px;'>" +
            time +
            "</font></div><div class='log_name'><font>" +
            number +
            "</font></div><img class='log_dir_out' src='img/outgoing.png' height='21px' width = '21px' ></div>" +
            call_log_var;
        update_log("recent_log", call_log_var);
      }
      update_value("phone_number", "");
      check_call_hit(number, "for_call");
      update_log("call_label", "00:00:00");
      update_ui("dialing");
      sendAnalyticsUsage("Calling");
    }

    // console.log("making_call", localStorage["call_tab_id"]);
    // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
    //   message: "make_call",
    //   data: params,
    // });

    chrome.runtime.sendMessage({
      message: "make_call",
      data: params,
    });

    enterprise_status = {
      status: "busy",
      timestamp: new Date().getTime(),
      client_name: localStorage["identity"],
      email_address: localStorage["usr_email"],
      Name: localStorage["Person_name"],
      FromNumber: localStorage["twilio_number"],
      Tonumber: to_number.replace(invalid, ""),
      direction: "Outgoing",
    };
    addSyncMap(localStorage["identity"], enterprise_status);
  });
  // call_tab_id
}
function format_number(value) {
  var present = false;
  var invalid = /[() |-]+/g;
  value = value.toString();
  value = value.replace(invalid, "");
  if (/[a-zA-Z|+]/.test(value)) {
    return value;
  } else if (value.charAt(0) == "1" || value.charAt(0) == "+") {
    if (value.length < 2) {
      return value;
    }
    value = value.substr(1, value.length);
    present = true;
  }
  var str = value;
  if (str.length < 4) {
    if (present) {
      str = "1 " + str;
    }
    return str;
  } else if (str.length > 6) {
    var firstThree = str.substring(0, 3);
    var secondthree = str.substring(3, 6);
    var lastdigits = str.substring(6);
    var formattedstring =
      "(" + firstThree + ") " + secondthree + "-" + lastdigits;
    if (present) {
      formattedstring = "1 " + formattedstring;
    }
    return formattedstring;
  } else if (str.length < 8) {
    if (str.length > 3) {
      var firstThree = str.substring(0, 3);
      var lastDigits = str.substring(3);
      var formattedstr = firstThree + "-" + lastDigits;
      if (present) {
        formattedstr = "1 " + formattedstr;
      }
      return formattedstr;
    }
  }
}

/****************************************************Make outgoing call *****************************************************/
function hangup() {
  times = 0;
  sendAnalyticsUsage("Call_hangup");
  var old_state = state;
  var conctn = connection;

  state = "ready";
  chrome.storage.local.set({ outgoing_number: "" });
  chrome.storage.local.set({ incoming_number: "" });
  chrome.storage.local.set({ state: state });

  incoming_number = "";
  outgoing_number = "";
  update_ui(state);
  // Twilio.Device.disconnectAll();
  if (old_state == "incoming") {
    update_user_action(
      "incoming",
      "incoming call , number: " + conctn.parameters.From
    );
    if (incoming_name != "") {
      update_contact("null", incoming_name, conctn.parameters.CallSid);
      incoming_name = "";
    }
  }
  chrome.storage.local.get(function (localStorage) {
    if (old_state == "incoming") {
      // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
      //   message: "reject_call",
      // });
      chrome.runtime.sendMessage({
        message: "reject_call",
      });
    }
    // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
    //   message: "disconnect_all",
    // });

    chrome.runtime.sendMessage({
      message: "disconnect_all",
    });

    if (
      localStorage["Customer_status"] == "Activation_code" ||
      localStorage["Customer_status"] == "local_licensed"
    ) {
      enterprise_status = {
        status: "online",
        timestamp: new Date().getTime(),
        client_name: localStorage["identity"],
        email_address: localStorage["usr_email"],
        Name: localStorage["Person_name"],
      };
      addSyncMap(localStorage["identity"], enterprise_status);
    }
  });
}

function flashBadge(message, interval) {
  call_flash_message = message;
  call_flash_interval = interval;
  flash();
}
function flash() {
  chrome.alarms.create("call_flash", {
    when: Date.now() + parseInt(call_flash_interval),
  });
}

function call_flash() {
  if (times == 0) {
    chrome.action.setBadgeText({ text: "" });
    return;
  }
  if (times % 2 == 0) {
    chrome.action.setBadgeText({ text: call_flash_message });
  } else {
    chrome.action.setBadgeText({ text: "" });
  }
  times--;
  flash();
}
/****************************************************Get CRM connection *****************************************************/

function check_call_hit(contact_num, purpose) {
  chrome.storage.local.get(function (localStorage) {
    console.log("purpose", purpose, "  ", localStorage["crm_type"]);
    if (!(contact_num.toString().length == 10)) {
      contact = contact_num.substring(contact_num.length - 10);
    } else contact = contact_num;
    var crm_typ = localStorage["crm_type"];
    switch (crm_typ) {
      case "nil":
        native_crm(contact, contact_num, purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "1":
        if (localStorage["api_key_1"])
          insightly_crm(contact, contact_num, "Contacts", purpose, function () {
            return Promise.resolve("Success");
          });
        break;
      case "2":
        if (localStorage["api_key_2"] && localStorage["agile_domain"])
          agile_crm(contact, contact_num, purpose, function () {
            return Promise.resolve("Success");
          });
        break;
      case "3":
        if (localStorage["hubspot_portal_id"])
          hubspot_crm(contact, contact_num, purpose, function () {
            return Promise.resolve("Success");
          });
        break;
      case "4":
        salesforce_crm(contact, contact_num, purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "5":
        zoho_crm(contact, contact_num, "Contacts", purpose, function () {
          return Promise.resolve("Success");
        });
        console.log("zoho_crm");
        break;
      case "6":
        console.log("param", contact_num);
        dynamic_crm(contact, contact_num, "contact", purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "7":
        sugar_crm(contact, contact_num, "Contacts", purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "8":
        freshsales_crm(contact, contact_num, "contact", purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "9":
        podio_crm(contact, contact_num, "contact", purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "10":
        zendesk_crm(
          encodeURIComponent(contact),
          encodeURIComponent(contact_num),
          purpose,
          function () {
            return Promise.resolve("Success");
          }
        );
        break;
      case "11":
        followupboss(contact, contact_num, purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "12":
        pipedrive(contact, contact_num, purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      case "13":
        monday_crm(contact, contact_num, purpose, function () {
          return Promise.resolve("Success");
        });
        break;
      default:
        return 0;
        break;
    }
  });
}

function native_crm(contact_num, contact, purpose, cb) {
  chrome.storage.local.get(async function (localStorage) {
    console.log(contact, purpose);
    if (
      localStorage["callback_url"] != null &&
      localStorage["callback_url"] != ""
    ) {
      try {
        console.log("Call back url found:" + localStorage["callback_url"]);
        var crm_req = localStorage["callback_url"];
        if (twilio_number == "") {
          number = localStorage["twilio_number"];
        } else {
          number = twilio_number;
        }
        number = number.replace("+", "");
        contact = contact.replace("+", "");
        contact = contact.replace("vm", "");
        await fetch(
          crm_req +
            "?phone=" +
            contact +
            "&my_number=" +
            number +
            "&their_number=" +
            contact,
          {
            method: "GET",
          }
        )
          .then((respons) =>respons.json())
          .then((res) => {
            console.log("res", res);
            if(!typeof(res) === 'object')
              res = JSON.parse(res);
            if (res.Url && res.Url != null && res.Url != "") {
              if (
                purpose != "for_sms" &&
                purpose != "for_vm" &&
                purpose != "for_auto_dialer" &&
                purpose != "update_notes"
              ) {
                open_crm_page(res.Url, purpose);
              }
            } else {
              if (purpose == "open_crm") {
                notify_user(
                  "log_div",
                  "log",
                  "This number does not exist in the CRM"
                );
              }
            }
            if (res.Name && res.Name != null && res.Name != "") {
              // localStorage[contact_num] = res.Name;
              chrome.storage.local.set({ contact_num: res.Name });
              if (purpose == "for_sms") {
                update_msg_name("+" + contact, res.Name);
              } else if (purpose == "for_auto_dialer") {
                update_msg_name("dialer_+" + contact, res.Name);
              } else if (purpose == "for_vm") {
                update_msg_name("vm_log_" + "+" + contact, res.Name);
              } else if (purpose == "update_notes") {
                var contact_info = {};
                contact_info = res;
                chrome.storage.local.set({
                  manual_contact_info: JSON.stringify(contact_info),
                });
                // localStorage["manual_contact_info"] = JSON.stringify(contact_info);
                // return contact_info;
              } else {
                update_incoming_name_label(res.Name);
              }
            } else {
              if (purpose == "for_sms" && purpose == "for_vm") {
                chrome.storage.local.set({ contact_num: res.Name });
                // localStorage[contact] = contact;
              } else {
                update_incoming_name_label("");
              }
            }
            cb("success");
          });
      } catch (err) {
        console.log("error occured", err);
        if (purpose == "for_sms" && purpose == "for_vm") {
          // setTimeout(function(){
          // native_crm(contact,purpose);
          // },1000)
        }
      }
    } else {
      if (purpose == "open_crm") {
        notify_user("log_div", "log", "This number does not exist in the CRM");
      }
      if (purpose == "for_sms") {
        chrome.storage.local.set({ contact_num: contact_num });
        // localStorage[contact] = contact;
      }
    }
  });
}
function insightly_crm(param, param_fullnum, source, purpose, cb) {
  chrome.storage.local.get(function (localStorage) {
    var url =
      "https://api.insight.ly/v2.2/" + source + "/Search?phone_number=" + param;
    fetch(url, {
      method: "GET",
      headers: {
        Authorization: "Basic  " + localStorage["api_key_1"],
      },
    })
      .then((respons) => respons.json())
      .then((response) => {
        if (response.length == 0 && source != "Leads")
          insightly_crm(param, "Leads", purpose, cb);
        else if (response.length == 0 && source == "Leads") {
          if (param != param_fullnum) {
            param = param_fullnum;
            insightly_crm(param, param_fullnum, source, purpose, cb);
          } else {
            chrome.storage.local.set({ insightly_contact_info: "null" });
            if (purpose == "open_crm") {
              notify_user(
                "log_div",
                "log",
                "This number does not exist in insightly crm"
              );
            }
            var store_obj = {};
            store_obj[param_fullnum] = param;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = param;
            chrome.storage.local.set(store_obj);
            if (purpose == "for_sms") {
              update_msg_name("+1" + param, param);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param, param);
            } else if (purpose == "for_vm") {
            }
            cb("return");
            return;
          }
        } else {
          console.log("final response from insightly_crm :", response[0]);
          var crm_page = "",
            name = "";
          if (source == "Leads")
            crm_page =
              "https://crm.na1.insightly.com/list/lead/?blade=/details/Leads/" +
              response[0]["LEAD_ID"];
          else
            crm_page =
              "https://crm.na1.insightly.com/list/contact/?blade=/details/Contact/" +
              response[0]["CONTACT_ID"];
          name = response[0]["FIRST_NAME"] + " " + response[0]["LAST_NAME"];
          var store_obj = {};
          store_obj[param_fullnum] = name;
          param = param_fullnum.substring(param_fullnum.length - 10);
          store_obj[param] = name;
          console.log("param_fullnum", param_fullnum, name, param);
          chrome.storage.local.set(store_obj);
          if (purpose == "for_sms") {
            update_msg_name("+1" + param, name);
          } else if (purpose == "for_auto_dialer") {
            update_msg_name("dialer_" + param, name);
          } else if (purpose == "for_vm") {
            update_msg_name("vm_log_" + "+1" + param, name);
          } else if (purpose == "update_notes") {
            console.log("CONTACT_ID", response[0]["CONTACT_ID"]);
            var contact_info = {};
            if (source == "Leads") {
              contact_info["id"] = response[0]["LEAD_ID"];
              contact_info["owner_id"] = response[0]["OWNER_USER_ID"];
              contact_info["type"] = "LEAD";
              console.log(JSON.stringify(contact_info));
            } else {
              contact_info.id = response[0]["CONTACT_ID"];
              contact_info["owner_id"] = response[0]["OWNER_USER_ID"];
              contact_info["type"] = "CONTACT";
            }
            chrome.storage.local.set(
              { insightly_contact_info: JSON.stringify(contact_info) },
              function (result) {
                cb("return");
              }
            );
            console.log("contact_info", contact_info);
            return contact_info;
          } else {
            update_incoming_name_label(name);
          }
          if (crm_page != "") {
            if (purpose != "for_sms") {
              open_crm_page(crm_page, purpose);
            }
          }
          if (purpose != "update_notes") {
            cb("return");
          }
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        cb("return");
      });
  });
}

function agile_crm(param, param_fullnum, purpose, cb) {
  chrome.storage.local.get(function (localStorage) {
    var url =
      "https://" +
      localStorage["agile_domain"] +
      ".agilecrm.com/dev/api/contacts/search/phonenumber/" +
      param;
    fetch(url, {
      method: "GET",
      headers: {
        Authorization: "Basic  " + localStorage["api_key_2"],
        Accept: "application/json",
      },
    })
      .then((respons) => respons.json())
      .then((response) => {
        var crm_page = "",
          name = "";
        if (response["id"])
          crm_page =
            "https://" +
            localStorage["agile_domain"] +
            ".agilecrm.com/#contact/" +
            response["id"];
        if (response["properties"]) {
          response["properties"].forEach(function (element, index) {
            if (element["name"] == "first_name")
              name = element["value"] + "" + name;
            if (element["name"] == "last_name")
              name = name + " " + element["value"];
          });
        } else {
          if (param != param_fullnum) {
            param = param_fullnum;
            agile_crm(param, param_fullnum, purpose, cb);
          } else {
            if (purpose == "open_crm") {
              notify_user(
                "log_div",
                "log",
                "This number does not exist in agile crm "
              );
            }
            var store_obj = {};
            store_obj[param_fullnum] = param;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = param;
            chrome.storage.local.set(store_obj);
          }
          update_msg_name("+1" + param, param);
          if (purpose == "for_vm")
            update_msg_name("vm_log_" + "+1" + param, param);
        }
        var store_obj = {};
        store_obj[param_fullnum] = name;
        param = param_fullnum.substring(param_fullnum.length - 10);
        store_obj[param] = name;
        console.log("param_fullnum", param_fullnum, name, param);
        chrome.storage.local.set(store_obj);
        if (purpose == "for_sms") {
          update_msg_name("+1" + param, name);
        } else if (purpose == "for_auto_dialer") {
          update_msg_name("dialer_" + param, name);
        } else if (purpose == "for_vm") {
          update_msg_name("vm_log_" + "+1" + param, name);
        } else if (purpose == "update_notes") {
          var contact_info = {};
          contact_info.id = response["id"];
          chrome.storage.local.set(
            { agile_contact_info: JSON.stringify(contact_info) },
            function () {
              cb("return");
            }
          );
          console.log("contact_info", JSON.stringify(contact_info));
        } else {
          update_incoming_name_label(name);
        }
        if (crm_page != "") {
          if (purpose != "for_sms") {
            open_crm_page(crm_page, purpose);
          }
        }
      })
      .catch((error) => {
        console.log("Error : ", error);
        cb("return");
      });
  });
}

function hubspot_crm(param, param_fullnum, purpose, cb) {
  chrome.storage.local.get(function (localStorage) {
    console.log("param", param_fullnum, purpose);
    var url = "https://api.hubapi.com/crm/v3/objects/contacts/search";
    var query = '{"query":"' + param + '"}';
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: " Bearer " + localStorage["hubspot_access_token"],
      },
      body: query,
    })
      .then((respons) => respons.json())
      .then((response) => {
        console.log("response", response);
        if ("status" in response && response.status == "error") {
          if (response.category == "EXPIRED_AUTHENTICATION") {
            get_hubspot_access_token(param, param_fullnum, purpose, cb);
          }
        } else if (response.total > 0) {
          var contact = response.results;
          if (contact[0]["properties"]) {
            var prop = contact[0]["properties"];
            var fname = "",
              lname = "";
            if (prop["firstname"]) fname = prop["firstname"];
            if (prop["lastname"]) lname = prop["lastname"];
            name = fname + " " + lname;
          }
          crm_page =
            "https://app.hubspot.com/contacts/" +
            localStorage["hubspot_portal_id"] +
            "/contact/" +
            contact[0]["id"];
          var store_obj = {};
          store_obj[param_fullnum] = name;
          param = param_fullnum.substring(param_fullnum.length - 10);
          store_obj[param] = name;
          console.log("param_fullnum", param_fullnum, name, param);
          chrome.storage.local.set(store_obj);
          if (purpose == "for_sms") {
            update_msg_name(param_fullnum, name);
          } else if (purpose == "for_auto_dialer") {
            update_msg_name("dialer_" + param_fullnum, name);
          } else if (purpose == "for_vm") {
            update_msg_name("vm_log_" + param_fullnum, name);
          } else if (purpose == "update_notes") {
            console.log("contact_info", contact);
            var contact_info = {};
            contact_info.id = contact[0]["id"];
            fetch(
              "https://api.hubapi.com/crm/v3/owners/?limit=100&archived=false",
              {
                method: "GET",
                headers: {
                  Accept: "application/json",
                  Authorization:
                    " Bearer " + localStorage["hubspot_access_token"],
                },
              }
            )
              .then((owner_respons) => owner_respons.json())
              .then((owner_response) => {
                console.log("owner_response", owner_response);
                contact_info.owner_id = owner_response["results"][0]["id"];
                chrome.storage.local.set(
                  { hubspot_contact_info: JSON.stringify(contact_info) },
                  function () {
                    cb("return");
                  }
                );
                console.log("contact_info", JSON.stringify(contact_info));
              });
          } else {
            update_incoming_name_label(name);
          }
          if (crm_page != "") {
            if (purpose != "for_sms") open_crm_page(crm_page, purpose);
          }
          if (purpose != "update_notes") {
            cb("return");
          }
        }
      })
      .catch((error) => {
        console.log("Error : ", error);
        cb("return");
      });
  });
}
function salesforce_crm(param, param_fullnum, purpose, cb) {
  chrome.storage.local.get(function (localStorage) {
    console.log("salesforce_crm", purpose);
    last4_param = param.slice(-4);
    var url =
      localStorage["salesforce_instance_url"] +
      "/services/data/v59.0/query/?q=SELECT+name,id,phone+from+Contact+WHERE+phone+LIKE+'%25" +
      last4_param +
      "'";
    fetch(url, {
      method: "GET",
      headers: {
        Authorization:
          "Bearer " + localStorage["salesforce_access_token"].trim(),
      },
    })
      .then((respons) => respons.json())
      .then((salesforceresposne) => {
        console.log(
          "fetched contact details from salesforce",
          salesforceresposne
        );
        if (
          salesforceresposne.records.length > 0 ||
          salesforceresposne.records.length != ""
        ) {
          for (i = 0; i < salesforceresposne.totalSize; i++) {
            var record = salesforceresposne.records[i];
            console.log("record", record);
            var name = "",
              crm_page = "";
            url = localStorage["salesforce_instance_url"];
            url = url.split(".my.cloudforce.com").join("");
            url = url.split(".my.salesforce.com").join("");
            console.log(modify_number(record["Phone"]));
            console.log(
              "format_number",
              modify_number(record["Phone"]).slice(-10)
            );
            if (modify_number(record["Phone"]).slice(-10) == param) {
              name = record["Name"];
              store_obj = {};
              store_obj[param_fullnum] = name;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = name;
              console.log("param_fullnum", param_fullnum, name, param);
              chrome.storage.local.set(store_obj);
              id = record["Id"];
              var crm_page =
                url +
                ".lightning.force.com/lightning/r/Contact/" +
                id +
                "/view";
              console.log(name, crm_page);
              if (purpose == "for_sms") {
                update_msg_name("+1" + param, name);
              } else if (purpose == "for_auto_dialer") {
                update_msg_name("dialer_" + param, name);
              } else if (purpose == "for_vm") {
                update_msg_name("vm_log" + "+1" + param, name);
              } else if (purpose == "update_notes") {
                var contact_info = {};
                contact_info.id = record["Id"];
                chrome.storage.local.set(
                  { salesforce_contact_info: JSON.stringify(contact_info) },
                  function () {
                    cb("return");
                  }
                );
              } else {
                update_incoming_name_label(name);
              }
              if (crm_page != "") {
                if (purpose == "open_crm") {
                  window_open(crm_page);
                } else if (
                  purpose != "for_auto_dialer" &&
                  purpose != "for_sms" &&
                  purpose != "for_vm" &&
                  purpose != "update_notes"
                ) {
                  open_crm_page(crm_page, purpose);
                }
              }
              if (purpose != "update_notes") {
                cb("return");
              }
              break;
            }
          }
        } else {
          if (salesforceresposne[0].errorCode == "INVALID_SESSION_ID") {
            get_salesforce_access_token(param, param_fullnum, purpose, cb);
          }
          var store_obj = {};
          store_obj[param_fullnum] = param;
          param = param_fullnum.substring(param_fullnum.length - 10);
          store_obj[param] = param;
          chrome.storage.local.set(store_obj);
          if (purpose == "open_crm") {
            notify_user(
              "log_div",
              "log",
              "This number does not exist in Salesforce crm"
            );
          } else {
            chrome.storage.local.set(
              { salesforce_contact_info: "null" },
              function () {
                cb("return");
              }
            );
          }
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  });
}

function get_salesforce_access_token(param, param_fullnum, purpose, cb) {
  chrome.storage.local.get(
    ["crm_type", "salesforce_refresh_token"],
    function (localStorage) {
      if (localStorage["crm_type"] == 4) {
        console.log("zoho_crm");
        fetch(get_salesforce_access_token_url, {
          body: JSON.stringify({
            refresh_token: localStorage["salesforce_refresh_token"],
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log("result", result);
            chrome.storage.local.set({ salesforce_access_token: result.token }); // changes
            salesforce_crm(param, param_fullnum, purpose, cb);
          });
      }
    }
  );
}
function get_zoho_access_token(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["crm_type", "zoho_refresh_token"],
    function (localStorage) {
      if (localStorage["crm_type"] == 5) {
        console.log("zoho_crm");
        fetch(get_zoho_access_token_url, {
          body: JSON.stringify({
            refresh_token: localStorage["zoho_refresh_token"],
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log("result", result);
            chrome.storage.local.set({ zoho_access_token: result.token }); // changes
            zoho_crm(param, param_fullnum, type, purpose, cb);
          });
      }
    }
  );
}
function get_dynamic_access_token(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["crm_type", "zoho_refresh_token"],
    function (localStorage) {
      if (localStorage["crm_type"] == 6) {
        console.log("dynamic_crm");
        fetch(get_dynamic_access_token_url, {
          body: JSON.stringify({
            refresh_token: localStorage["dynamic_refresh_token"],
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log("result", result);
            result = JSON.parse(result);
            chrome.storage.local.set({
              dynamic_access_token: result.access_token,
            });
            chrome.storage.local.set({
              dynamic_expired_on: parseInt(result.expires_on) * 1000,
            });
            dynamic_crm(param, param_fullnum, type, purpose, cb);
          });
      }
    }
  );
}
function get_podio_access_token(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["crm_type", "podio_refresh_token"],
    function (localStorage) {
      if (localStorage["crm_type"] == 9) {
        console.log("podio_crm");
        fetch(get_podio_access_token_url, {
          body: JSON.stringify({
            refresh_token: localStorage["podio_refresh_token"],
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log("result", result);
            chrome.storage.local.set({ podio_access_token: result.token }); // changes
            podio_crm(param, param_fullnum, type, purpose, cb);
          });
      }
    }
  );
}
function get_hubspot_access_token(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["crm_type", "hubspot_refresh_token"],
    function (localStorage) {
      if (localStorage["crm_type"] == 3) {
        console.log("hubspot_crm");
        fetch(get_hubspot_access_token_url, {
          body: JSON.stringify({
            refresh_token: localStorage["hubspot_refresh_token"],
          }),
          method: "POST",
        })
          .then((respons) => respons.json())
          .then((result) => {
            console.log("result", result);
            chrome.storage.local.set({ hubspot_access_token: result.token }); // changes
            hubspot_crm(param, param_fullnum, type, purpose, cb);
          });
      }
    }
  );
}
function zoho_crm(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["zoho_portal_name", "zoho_access_token", "zoho_org_id"],
    function (localStorage) {
      crm_page = "";
      var url =
        "https://www.zohoapis.com/crm/v2/" + type + "/search?phone=" + param;
      fetch(url, {
        method: "GET",
        headers: {
          Authorization: "Bearer " + localStorage["zoho_access_token"],
        },
      })
        .then((respons) => respons.json())
        .then((response) => {
          if (
            "code" in response &&
            (response.code == "AUTHENTICATION_FAILURE" ||
              response.code == "INVALID_TOKEN")
          ) {
            get_zoho_access_token(param, param_fullnum, type, purpose, cb);
          } else {
            if ("data" in response) {
              var response = response.data[0];
              var name = response["Full_Name"];
              var store_obj = {};
              store_obj[param_fullnum] = name;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = name;
              console.log(
                "param_fullnum",
                param_fullnum,
                name,
                param,
                store_obj
              );
              chrome.storage.local.set(store_obj);
              if (
                !(localStorage["zoho_portal_name"] != undefined) ||
                localStorage.zoho_portal_name == ""
              )
                crm_page =
                  "https://crm.zoho.com/crm/EntityInfo.do?module=" +
                  type +
                  "&id=" +
                  response["id"];
              else
                crm_page =
                  "https://crmplus.zoho.com/" +
                  localStorage["zoho_portal_name"] +
                  "/index.do#crm/org" +
                  localStorage["zoho_org_id"] +
                  "/tab/" +
                  type +
                  "/" +
                  response["id"];
              if (purpose == "for_sms") {
                update_msg_name(param_fullnum, name);
              } else if (purpose == "for_auto_dialer") {
                update_msg_name("dialer_" + param, name);
              } else if (purpose == "for_vm") {
                update_msg_name("vm_log" + param_fullnum, name);
              } else if (purpose == "update_notes") {
                var contact_info = {};
                contact_info.id = response["id"];
                contact_info.type = type;
                chrome.storage.local.set(
                  { zoho_contact_info: JSON.stringify(contact_info) },
                  function () {
                    cb("return");
                  }
                );
              }

              if (purpose !== "for_auto_dialer" && purpose !== "update_notes") {
                update_incoming_name_label(name);
              }

              if (crm_page != "") {
                if (purpose == "open_crm") {
                  window_open(crm_page);
                } else if (
                  purpose != "for_auto_dialer" &&
                  purpose != "for_sms" &&
                  purpose != "for_vm" &&
                  purpose != "update_notes"
                ) {
                  open_crm_page(crm_page, purpose);
                }
              }
              if (purpose != "update_notes") {
                cb("return");
              }
            } else {
            }
          }
        })
        .catch((error) => {
          console.log("error : ", error);
          var code = error["code"];
          if (code == "INVALID_TOKEN") {
            get_zoho_access_token(param, param_fullnum, type, purpose, cb);
          } else {
            if (type != "Leads") {
              zoho_crm(param, param_fullnum, "Leads", purpose, cb);
            } else if (type == "Leads") {
              if (param != param_fullnum) {
                param = param_fullnum;
                zoho_crm(param, param_fullnum, "Contacts", purpose, cb);
              } else {
                /*var store_obj = {};
            store_obj[param_fullnum] = param;
            param = param_fullnum.substring(param_fullnum.length-10);
            store_obj[param] = param;
            chrome.storage.local.set(store_obj);
            if(purpose == "open_crm"){
              console.log("124");
              notify_user("log_div","log","This number does not exist in zoho crm");
              cb("return");
            }
            else if(purpose == "update_notes"){
              chrome.storage.local.set({zoho_contact_info:"null"},function(){
                cb("return");
              });
            }*/
              }
            }
          }
        });
    }
  );
}
function dynamic_crm(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    [
      "domain_url",
      "dynamic_access_token",
      "dynamic_app_id",
      "dynamic_expired_on",
    ],
    function (localStorage) {
      crm_page = "";
      var url =
        "https://" +
        localStorage["domain_url"] +
        "/api/data/v9.0/" +
        type +
        "s?$filter=telephone1 eq '" +
        param +
        "' or telephone1 eq '" +
        param.substr(0, 3) +
        "-" +
        param.substr(3, 3) +
        "-" +
        param.substr(6) +
        "' or mobilephone eq '" +
        param +
        "' or mobilephone eq '" +
        param.substr(0, 3) +
        "-" +
        param.substr(3, 3) +
        "-" +
        param.substr(6) +
        "' or telephone2 eq '" +
        param +
        "' or telephone2 eq '" +
        param.substr(0, 3) +
        "-" +
        param.substr(3, 3) +
        "-" +
        param.substr(6) +
        "'";
      fetch(url, {
        method: "GET",
        headers: {
          Authorization: "Bearer " + localStorage["dynamic_access_token"],
        },
      })
        .then((respons) => respons.json())
        .then((resp) => {
          if (resp.value[0]) {
            var response = resp.value[0];
            var name = response["fullname"];
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            crm_page =
              "https://" +
              localStorage["domain_url"] +
              "/main.aspx?appid=" +
              localStorage["dynamic_app_id"] +
              "&pagetype=entityrecord&etn=" +
              type +
              "&id=" +
              response[type + "id"];
            if (purpose == "for_sms") {
              update_msg_name("+1" + param, name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param, name);
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + "+1" + param, name);
            } else if (purpose == "update_notes") {
              var contact_info = {};
              contact_info.id = type + "s" + "(" + response[type + "id"] + ")";
              if (type == "contact") {
                contact_info.type = "Contact_Annotation";
              } else if (type == "lead") {
                contact_info.type = "Lead_Annotation";
              }
              chrome.storage.local.set(
                { dynamic_contact_info: JSON.stringify(contact_info) },
                function () {
                  cb("return");
                }
              );
            } else {
              update_incoming_name_label(name);
            }
            if (crm_page != "") {
              if (purpose == "open_crm") {
                window_open(crm_page);
              } else if (
                purpose != "for_auto_dialer" &&
                purpose != "for_sms" &&
                purpose != "for_sms" &&
                purpose != "update_notes"
              ) {
                open_crm_page(crm_page, purpose);
              }
            }
            if (purpose != "update_notes") {
              cb("return");
            }
          } else if (type != "lead") {
            dynamic_crm(param, param_fullnum, "lead", purpose, cb);
          } else {
            if (param != param_fullnum) {
              param = param_fullnum;
              dynamic_crm(param, param_fullnum, "contact", purpose, cb);
            } else {
              var store_obj = {};
              store_obj[param_fullnum] = param;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = param;
              chrome.storage.local.set(store_obj);
              if (purpose == "open_crm") {
                notify_user(
                  "log_div",
                  "log",
                  "This number does not exist in Dynamic 365 crm"
                );
              }
              chrome.storage.local.set(
                { dynamic_contact_info: "null" },
                function () {
                  cb("return");
                }
              );
            }
          }
        })
        .catch(
          (error) =>
            function () {
              if (now > localStorage["dynamic_expired_on"]) {
                get_dynamic_access_token(
                  param,
                  param_fullnum,
                  type,
                  purpose,
                  cb
                );
              } else {
                console.log("error : ", error);
                var store_obj = {};
                store_obj[param_fullnum] = param;
                param = param_fullnum.substring(param_fullnum.length - 10);
                store_obj[param] = param;
                chrome.storage.local.set(store_obj);
                cb("return");
              }
            }
        );
    }
  );
}
function get_sugar_crm_token(domain_url, sugar_uname, sugar_psw) {
  var oauth2_token_arguments =
    '{"grant_type":"password","client_id":"sugar","client_secret":"","username":"' +
    sugar_uname +
    '","password":"' +
    sugar_psw +
    '","platform":"base"}';
  var auth_url = "https://" + domain_url + "/rest/v10/oauth2/token";
  fetch(auth_url, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: oauth2_token_arguments,
  })
    .then((response) => response.json())
    .then((token) => {
      chrome.storage.local.set({
        sugar_access_token: token["access_token"],
        sugar_refresh_token: token["refresh_token"],
        sugar_expire_in: token["refresh_expires_in"] + "000",
      });
    });
}

function sugar_crm(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "sugar_access_token"],
    function (localStorage) {
      var filter_arguments =
        '{"filter":[{"$or":[{"phone_mobile":{"$starts":"' +
        param +
        '"}},{"phone_home":{"$starts":"' +
        param +
        '"}},{"phone_work":{"$starts":"' +
        param +
        '"}},{"phone_other":{"$starts":"' +
        param +
        '"}}]}],"max_num":1,"offset":0,"fields":"","order_by":"date_entered","favorites":false,"my_items":false}';
      var url =
        "https://" +
        localStorage["domain_url"] +
        "/rest/v10/" +
        type +
        "/filter";
      fetch(url, {
        method: "POST",
        headers: {
          Authorization: "oauth-token" + localStorage["sugar_access_token"],
        },
        body: filter_arguments,
      })
        .then((respons) => respons.json())
        .then((resp) => {
          if (resp.records.length() > 0) {
            var id = response["records"][0]["id"];
            var name = response["records"][0]["name"];
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            var crm_page =
              "https://" + localStorage["domain_url"] + "/#" + type + "/" + id;
            if (purpose == "open_crm") {
              window_open(crm_page);
            } else if (
              purpose != "for_auto_dialer" &&
              purpose != "for_sms" &&
              purpose != "for_vm"
            ) {
              open_crm_page(crm_page, purpose);
            }
            if (purpose == "for_sms") {
              update_msg_name("+1" + param, name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param, name);
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + "+1" + param, name);
            } else {
              update_incoming_name_label(name);
            }
            cb("return");
          } else {
            if (type != "Leads") {
              sugar_crm(param, param_fullnum, "Leads", purpose, cb);
            } else if (param != param_fullnum) {
              param = param_fullnum;
              sugar_crm(param, param_fullnum, "Contacts", purpose, cb);
            } else {
              var store_obj = {};
              store_obj[param_fullnum] = param;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = param;
              chrome.storage.local.set(store_obj);
              if (purpose == "open_crm") {
                notify_user(
                  "log_div",
                  "log",
                  "This number does not exist in Sugar crm"
                );
              }
              cb("return");
            }
          }
        });
    }
  );
}

function get_sugar_access_token() {
  chrome.storage.local.get(
    ["domain_url", "sugar_refresh_token"],
    function (localStorage) {
      var auth_url =
        "https://" + localStorage["domain_url"] + "/rest/v10/oauth2/token";
      fetch(auth_url, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: oauth2_token_arguments,
      })
        .then((respons) => respons.json())
        .then((token) => {
          chrome.storage.local.set({
            sugar_access_token: token["access_token"],
            sugar_refresh_token: token["refresh_token"],
            sugar_expire_in: token["refresh_expires_in"] + "000",
          });
        });
    }
  );
}

function freshsales_crm(param, param_fullnum, type, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "api_key_8"],
    function (localStorage) {
      fetch(
        base_url +
          "get_contact_in_crm.php?mobile_number=" +
          param +
          "&host_name=" +
          localStorage["domain_url"] +
          "&token=" +
          localStorage["api_key_8"]
      )
        .then((respons) => respons.json())
        .then((resp) => {
          if (resp.status == "contact not found") {
            if (param != param_fullnum) {
              param = param_fullnum;
              freshsales_crm(param, param_fullnum, "contact", purpose, cb);
            }
            var store_obj = {};
            store_obj[param_fullnum] = param;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = param;
            chrome.storage.local.set(store_obj);
            // localStorage[param_fullnum] = param;
            if (purpose == "open_crm") {
              notify_user(
                "log_div",
                "log",
                "This number does not exist in Freshsales"
              );
            }
            cb("return");
          } else {
            if (resp["type"] == "contact") {
              var name = resp["response"]["contacts"][0]["display_name"];
              var store_obj = {};
              store_obj[param_fullnum] = name;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = name;
              chrome.storage.local.set({ store_obj });
              chrome.storage.local.set({ param_fullnum: name });
              var id = resp["response"]["contacts"][0]["id"];
              var crm_page =
                "https://" + localStorage["domain_url"] + "/contacts/" + id;
            } else if (resp["type"] == "lead") {
              var name = resp["response"]["leads"][0]["display_name"];
              var store_obj = {};
              store_obj[param_fullnum] = name;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = name;
              chrome.storage.local.set({ store_obj });
              chrome.storage.local.set({ param_fullnum: name });
              var id = resp["response"]["leads"][0]["id"];
              var crm_page =
                "https://" + localStorage["domain_url"] + "/leads/" + id;
            }
            if (crm_page !== "") {
              if (purpose == "open_crm") {
                window_open(crm_page);
              } else if (
                purpose != "for_auto_dialer" &&
                purpose != "for_sms" &&
                purpose != "for_vm"
              ) {
                open_crm_page(crm_page);
              }
            }
            if (purpose == "for_sms") {
              update_msg_name("+1" + param, name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param, name);
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + "+1" + param, name);
            } else {
              update_incoming_name_label(name);
            }
            cb("return");
          }
        });
    }
  );
}

function podio_crm(param, param_fullnum, type, purpose, cb) {
  console.log("purpose", purpose);
  chrome.storage.local.get(
    ["podio_app_id", "podio_access_token"],
    function (localStorage) {
      crm_page = "";
      var url =
        "https://api.podio.com/search/app/" +
        localStorage["podio_app_id"] +
        "/";
      var query = '{"query":"' + param + '"}';
      fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + localStorage["podio_access_token"],
        },
        body: query,
      })
        .then((respons) => respons.json())
        .then((response) => {
          if(response["error"]=="unauthorized"){
            console.log("response unauthorized")
            get_podio_access_token(param, param_fullnum, type, purpose, cb);

          }
          if (response.length == 0) {
            if (param != param_fullnum) {
              param = param_fullnum;
              podio_crm(param, param_fullnum, "Contacts", purpose, cb);
            } else {
              var store_obj = {};
              store_obj[param_fullnum] = param_fullnum;
              param = param_fullnum.substring(param_fullnum.length - 10);
              store_obj[param] = param_fullnum;
              console.log("param_fullnum", param_fullnum, name, param);
              chrome.storage.local.set({ store_obj });
              if (purpose == "open_crm") {
                notify_user(
                  "log_div",
                  "log",
                  "This number does not exist in Podio"
                );
                cb("return");
              } else if (purpose == "update_notes") {
                chrome.storage.local.set(
                  { podio_contact_info: "null" },
                  function () {
                    cb("return");
                  }
                );
              } else {
                cb("return");
              }
            }
          } else {
            var podio_url = response[0]["link"];
            var name = response[0]["title"];
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            var crm_page = podio_url;
            console.log(crm_page);
            if (purpose == "open_crm") {
              window_open(crm_page);
            } else if (
              purpose != "for_auto_dialer" &&
              purpose != "for_sms" &&
              purpose != "for_vm" &&
              purpose != "update_notes"
            ) {
              open_crm_page(crm_page, purpose);
            }
            if (purpose == "for_sms") {
              update_msg_name(param_fullnum, name);
              cb("return");
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param_fullnum, name);
              cb("return");
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + param_fullnum, name);
              cb("return");
            } else if (purpose == "update_notes") {
              console.log("podio_contact_info");
              var contact_info = {};
              contact_info.item_id = response[0]["item"]["item_id"];
              chrome.storage.local.set(
                { podio_contact_info: JSON.stringify(contact_info) },
                function () {
                  cb("return");
                }
              );
            } else {
              update_incoming_name_label(name);
              cb("return");
            }
          }
        })
        .catch((err) => {
          console.log(err);
          // response = JSON.parse(err);
          if (err["error"] == "unauthorized") {
            get_podio_access_token(param, param_fullnum, type, purpose, cb);
          }
        });
    }
  );
}
function zendesk_crm(param, param_fullnum, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "zendesk_email_add", "zendesk_password"],
    function (localStorage) {
      console.log(
        localStorage["domain_url"],
        localStorage["zendesk_email_add"],
        localStorage["zendesk_password"]
      );
      var url =
        "https://" +
        localStorage["domain_url"] +
        "/api/v2/search.json?query=type%3Auser+phone%3A" +
        param;
      fetch(url, {
        method: "GET",
        headers: {
          Authorization:
            "Basic " +
            btoa(
              localStorage["zendesk_email_add"] +
                ":" +
                localStorage["zendesk_password"]
            ),
        },
      })
        .then((res) => res.json())
        .then((response) => {
          console.log(response);
          if (response["count"] > 0) {
            var name = response["results"][0]["name"];
            param = decodeURIComponent(param);
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            if (purpose == "open_crm") {
              var crm_page =
                "https://" +
                localStorage["domain_url"] +
                "/agent/users/" +
                response["results"][0]["id"] +
                "/requested_tickets";
              window_open(crm_page);
            } else if (
              purpose != "for_auto_dialer" &&
              purpose != "for_sms" &&
              purpose != "for_vm"
            ) {
              var crm_page =
                "https://" +
                localStorage["domain_url"] +
                "/agent/users/" +
                response["results"][0]["id"] +
                "/requested_tickets";
              open_crm_page(crm_page, purpose);
            }
            if (purpose == "for_sms") {
              update_msg_name(decodeURIComponent(param_fullnum), name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name(
                "dialer_" + decodeURIComponent(param_fullnum),
                name
              );
            } else if (purpose == "for_vm") {
              update_msg_name(
                "vm_log" + decodeURIComponent(param_fullnum),
                name
              );
            } else {
              update_incoming_name_label(name);
            }
            cb("return");
          } else {
            if (param != param_fullnum) {
              param = param_fullnum;
              zendesk_crm(param, param_fullnum, purpose, cb);
            } else {
              chrome.storage.local.set({ param: decodeURIComponent(param) });
              if (purpose == "open_crm") {
                notify_user(
                  "log_div",
                  "log",
                  "This number does not exist in Zendesk"
                );
              }
              cb("return");
            }
          }
        });
    }
  );
}
function followupboss(contact, param_fullnum, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "api_key_11"],
    function (localStorage) {
      var url = "https://api.followupboss.com/v1/people?phone=" + contact;
      fetch(url, {
        method: "GET",
        headers: {
          Authorization: "Basic " + btoa(localStorage["api_key_11"]),
        },
      })
        .then((respons) => respons.json())
        .then((response) => {
          if (response.people.length > 0) {
            var name =
              response.people[0].firstName + " " + response.people[0].lastName;
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            var id = response.people[0].id;
            if (localStorage["domain_url"].indexOf("http") > -1)
              var crm_page =
                localStorage["domain_url"] + "/2/people/view/" + id;
            else
              var crm_page =
                "https://" +
                localStorage["domain_url"] +
                "/2/people/view/" +
                id;
            if (purpose == "open_crm") {
              window_open(crm_page);
            } else if (
              purpose != "for_auto_dialer" &&
              purpose != "for_sms" &&
              purpose != "for_vm" &&
              purpose != "update_notes"
            ) {
              open_crm_page(crm_page, purpose);
            }
            if (purpose == "for_sms") {
              update_msg_name(param_fullnum, name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param_fullnum, name);
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + param_fullnum, name);
            } else if (purpose == "update_notes") {
              var contact_info = {};
              contact_info.id = response.people[0].id;
              chrome.storage.local.set(
                { followupboss_contact_info: JSON.stringify(contact_info) },
                function () {
                  cb("return");
                }
              );
            } else {
              update_incoming_name_label(name);
            }
            if (purpose != "update_notes") {
              cb("return");
            }
          } else {
            chrome.storage.local.set(
              { followupboss_contact_info: "null" },
              function () {
                cb("return");
              }
            );
            if (purpose == "open_crm") {
              notify_user(
                "log_div",
                "log",
                "This number does not exist in Followupboss"
              );
            }
            var store_obj = {};
            store_obj[param_fullnum] = param_fullnum;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = param_fullnum;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set({ store_obj });
          }
        });
    }
  );
}
function pipedrive(contact, param_fullnum, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "api_key_12"],
    function (localStorage) {
      var url =
        "https://api.pipedrive.com/v1/persons/search?term=" +
        contact +
        "&start=0&api_token=" +
        localStorage["api_key_12"];
      fetch(url, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
        },
      })
        .then((respons) => respons.json())
        .then((response) => {
          if (response.success == true || response.success == "true") {
            var id = response.data.items[0].item.id;
            var name = response.data.items[0].item.name;
            var store_obj = {};
            store_obj[param_fullnum] = name;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = name;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set(store_obj);
            var crm_page =
              "https://" + localStorage["domain_url"] + "/person/" + id;
            if (purpose == "open_crm") {
              window_open(crm_page);
            } else if (
              purpose != "for_auto_dialer" &&
              purpose != "for_sms" &&
              purpose != "for_vm" &&
              purpose != "update_notes"
            ) {
              open_crm_page(crm_page, purpose);
            }
            if (purpose == "for_sms") {
              update_msg_name(param_fullnum, name);
            } else if (purpose == "for_auto_dialer") {
              update_msg_name("dialer_" + param_fullnum, name);
            } else if (purpose == "for_vm") {
              update_msg_name("vm_log" + param_fullnum, name);
            } else if (purpose == "update_notes") {
              var contact_info = {};
              contact_info.id = response.data.items[0].item.id;
              chrome.storage.local.set(
                { pipedrive_contact_info: JSON.stringify(contact_info) },
                function () {
                  cb("return");
                }
              );
              console.log(contact_info);
            } else {
              update_incoming_name_label(name);
            }
            if (purpose != "update_notes") {
              cb("return");
            }
          } else {
            var store_obj = {};
            store_obj[param_fullnum] = param_fullnum;
            param = param_fullnum.substring(param_fullnum.length - 10);
            store_obj[param] = param_fullnum;
            console.log("param_fullnum", param_fullnum, name, param);
            chrome.storage.local.set({ store_obj });
            if (purpose == "open_crm") {
              notify_user(
                "log_div",
                "log",
                "This number does not exist in Pipedrive"
              );
            }
            cb("return");
          }
        });
    }
  );
}
function monday_crm(contact, param_fullnum, purpose, cb) {
  chrome.storage.local.get(
    ["domain_url", "api_key_13"],
    function (localStorage) {
      var url = "https://api.monday.com/v2/";
      var jsondata = '{"query":"{boards{id}}"}';
      fetch(url, {
        method: "POST",
        headers: {
          Authorization: localStorage["api_key_13"],
          "Content-type": "application/json",
        },
        body: jsondata,
      })
        .then((respons) => respons.json())
        .then((response) => {
          console.log("response", response, param_fullnum);
          boards = response.data.boards;
          boards.forEach(function (value) {
            var xml_url = "https://api.monday.com/v2/";
            var xml_jsondata = {
              query: `query{
                items_page_by_column_values(
                  limit: 50,
                  board_id: ${value.id},
                  columns: {column_id: "contact_phone", column_values: ["${param_fullnum}"]}) 
                  {cursor items
                    {
                  id
                  name
                  }
                }
              }`,
            };

            fetch(xml_url, {
              method: "POST",
              headers: {
                Authorization: localStorage["api_key_13"],
                "Content-Type": "application/json",
                "API-Version": "2023-10",
              },
              body: JSON.stringify(xml_jsondata),
            })
              .then((respons) => respons.json())
              .then((xml_response) => {
                data = xml_response.data.items_page_by_column_values.items;
                if (data.length > 0) {
                  console.log("response", xml_response);
                  var id = data[0].id;
                  var name = data[0].name;
                  var store_obj = {};
                  store_obj[param_fullnum] = name;
                  param = param_fullnum.substring(param_fullnum.length - 10);
                  store_obj[param] = name;
                  console.log("param_fullnum", param_fullnum, name, param);
                  chrome.storage.local.set(store_obj);
                  console.log("name", name);
                  if (purpose == "open_crm") {
                    console.log("Open_crm");
                    var crm_page =
                      "https://" +
                      localStorage["domain_url"] +
                      "/boards/" +
                      value.id +
                      "/pulses/" +
                      id;
                    window_open(crm_page);
                  } else if (
                    purpose != "for_auto_dialer" &&
                    purpose != "for_sms" &&
                    purpose != "for_vm"
                  ) {
                    var crm_page =
                      "https://" +
                      localStorage["domain_url"] +
                      "/boards/" +
                      value.id +
                      "/pulses/" +
                      id;
                    open_crm_page(crm_page, purpose);
                  }
                  if (purpose == "for_sms") {
                    update_msg_name(decodeURIComponent(param_fullnum), name);
                  } else if (purpose == "for_auto_dialer") {
                    update_msg_name(
                      "dialer_" + decodeURIComponent(param_fullnum),
                      name
                    );
                  } else if (purpose == "for_vm") {
                    update_msg_name(
                      "vm_log" + decodeURIComponent(param_fullnum),
                      name
                    );
                  } else {
                    update_incoming_name_label(name);
                  }
                  cb("return");
                  return false;
                } else {
                  if (!localStorage[param_fullnum] != undefined) {
                    chrome.storage.local.set({ param_fullnum: param_fullnum });
                  }
                  cb("return");
                }
              });
          });
        });
    }
  );
}
// test();
function test() {}
function update_incoming_name_label(name) {
  if (name != " " && name != "") {
    incoming_name = name;
    console.log("update_incoming_name_label(name)", name);
    update_log("incoming_name", name);
    update_log("num", name);
  } else {
    incoming_name = "";
    update_log("incoming_name", "");
  }
}
function update_msg_name(number, name) {
  var views = chrome.extension.getViews({
    type: "popup",
  });
  if (number.indexOf("dialer_") == -1) {
    if (number.indexOf("vm_log_") == -1) {
      for (var i = 0; i < views.length; i++) {
        if (views[i].document.getElementById(number) != null)
          views[i].document
            .getElementById(number)
            .getElementsByClassName("inbox_log_num")[0].innerHTML =
            "<b>" + name + "</b>";
      }
    } else if (number.indexOf("vm_log_") == 0) {
      for (var i = 0; i < views.length; i++) {
        if (views[i].document.getElementById(number) != null) {
          console.log(views[i].document.getElementById(number));
          views[i].document.getElementById(number).innerText =
            "<b>" + name + "</b>";
        }
      }
    }
  } else if (number.indexOf("dialer_") == 0) {
    caller_number = number.split("dialer_");
    for (var i = 0; i < views.length; i++) {
      if (views[i].document.getElementById(number) != null)
        console.log(views[i].document.getElementById(number));

      views[i].document.getElementById(number).innerHTML =
        "<b>" + name + "</b> - " + caller_number[1];
    }
  }
}
function open_crm_page(url, purpose) {
  chrome.storage.local.get(["hit_on_ring"], function (localStorage) {
    if (localStorage["hit_on_ring"] === "true") {
      call_hit_url = "";
      console.log(url);
      window_open(url);
    } else {
      console.log("open_crm_page(url,purpose)");
      if (purpose == "open_crm") {
        call_hit_url = "";
        // if(url != window.location.href)
        // window_open(url);
      } else {
        call_hit_url = url;
      }
    }
  });
}
function update_contact(index, name, call_sid) {
  fetch(update_contact_url, {
    body: JSON.stringify({ name: name, call_sid: call_sid, index: index }),
    method: "POST",
  })
    .then((respons) => respons.json())
    .then((resp) => {});
}

/****************************************************Hide and show view common function *****************************************************/
function hide_view(view_id) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "hide_view", view_id: view_id })
    );
  });
}
function show_view(view_id) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "show_view", view_id: view_id })
    );
  });
}

function change_audio_src(audio_id, src_id, src_value) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({
        type: "change_audio_src",
        param1: audio_id,
        param2: src_id,
        param3: src_value,
      })
    );
  });
}
/****************************************************Enable and disable sms vm and call hit functions *****************************************************/

function hit_on_ring_change(checked) {
  if (checked == "checked") {
    sendAnalyticsUsage("hit_on_ring");
    chrome.storage.local.set({ hit_on_ring: "true" });
  } else {
    chrome.storage.local.set({ hit_on_ring: "false" });
  }
}
function enable_mesg(checked) {
  if (checked == "checked") {
    sendAnalyticsUsage("Enable_Message");
    show_view("enable_sms");
    hide_view("disable_sms");
    show_view("enable_msg_btn");
    chrome.storage.local.set({ enable_msg: "true" });
  } else {
    show_view("disable_sms");
    hide_view("enable_sms");
    chrome.storage.local.set({
      enable_msg: "false",
      click_to_call: "true",
      click_to_sms: "false",
      ask_user: "false",
    });
  }
}
function enable_VM(checked, greeting) {
  if (checked == "checked") {
    sendAnalyticsUsage("Enable_Voicemail");
    show_view("enable_vm");
    hide_view("disable_vm");
    show_view("enable_vm_btn");
    chrome.storage.local.set({ enable_vm: "true" });
    if (greeting == "") {
      chrome.storage.local.set({ vm_greeting: "" });
    } else {
      chrome.storage.local.set({ vm_greeting: greeting });
    }
  } else {
    hide_view("enable_vm");
    show_view("disable_vm");
    chrome.storage.local.set({ enable_vm: "false" });
  }
}

/**************************************************** UI common funtions *****************************************************/
function append_list(id, list) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "append_list", id: id, list: list })
    );
  });
}
function update_log(id, message) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "update_log", id: id, message: message })
    );
  });
  logText = message;

  if (id == "message-list") {
    scroll_down("message-list-wrapper");
  }
}
function scroll_down(id) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "scroll_down", id: id })
    );
  });
}
function update_css(id, property, value) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({
        type: "update_css",
        id: id,
        property: property,
        value: value,
      })
    );
  });
}
function update_value(id, message) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "update_value", id: id, message: message })
    );
  });
  logText = message;
}
function update_span(id, message) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "update_span", id: id, message: message })
    );
  });
}
function update_focus(id) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "update_focus", id: id })
    );
  });
}
function update_checkbox(id, value) {
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) =>
      client.postMessage({ type: "update_checkbox", id: id, value: value })
    );
  });
}
function update_settings() {
  state = "settings";
  update_ui(state);
  sendAnalyticsUsage("Settings_page");
}
function back_settings() {
  state = "ready";
  update_ui(state);
  sendAnalyticsUsage("Ready_page");
}

/****************************************************Get SMS page *****************************************************/
function go_inbox() {
  chrome.storage.local.get(
    ["registered", "last_check_sms_timestamp"],
    function (localStorage) {
      if (localStorage["registered"]) {
        var timestamp = localStorage["last_check_sms_timestamp"];
        get_inbox_sms(timestamp, "inbox");
        if (flashtype == "SMS") times = 0;
      }
      state = "inbox";
      update_ui(state);
      sendAnalyticsUsage("Message_page");
    }
  );
}
function refresh_inbox() {
  chrome.storage.local.get(
    ["last_check_sms_timestamp"],
    function (localStorage) {
      hide_view("refresh_inbox");
      show_view("refresh_inbox_spin");
      var check_timestamp = localStorage["last_check_sms_timestamp"];
      get_inbox_sms(check_timestamp, "inbox");
      if (flashtype == "SMS") times = 0;
      state = "inbox";
      update_ui(state);
    }
  );
}
function back_to_inbox() {
  chrome.storage.local.get(
    ["last_check_sms_timestamp"],
    function (localStorage) {
      state = "inbox";
      update_ui(state);
      var check_timestamp = localStorage["last_check_sms_timestamp"];
      get_inbox_sms(check_timestamp, "inbox");
      if (flashtype == "SMS") times = 0;
    }
  );
}
function alert_inbox_sms() {
  chrome.storage.local.get(
    [
      "last_check_sms_timestamp",
      "sid",
      "authtoken",
      "twilio_number",
      "call_tab_id",
    ],
    function (localStorage) {
      if (localStorage["last_check_sms_timestamp"] != undefined) {
        var timestamp = localStorage["last_check_sms_timestamp"];
      } else {
        var timestamp = "new";
      }
      fetch(sms_log_url, {
        body: JSON.stringify({
          sid: localStorage.sid,
          token: localStorage.authtoken,
          number: localStorage.twilio_number,
          from: "not_inbox",
          timestamp: timestamp,
          app_sid: app_sid,
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          if (result.new_message == "true") {
            /*var audio = new Audio('chin-up.mp3');
        audio.play();*/
            flashtype = "SMS";
            times = 300;
            flashBadge("SMS", "1000");
            // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
            //   message: "play_audio",
            // });

            chrome.runtime.sendMessage({
              message: "play_audio",
            });
          }
        });
    }
  );
}
function alert_vm() {
  console.log("alert_vm");
  chrome.storage.local.get(
    ["last_check_vm_timestamp", "dialer_token", "call_tab_id"],
    function (localStorage) {
      if (localStorage["last_check_vm_timestamp"] != undefined) {
        var timestamp = localStorage["last_check_vm_timestamp"];
      } else {
        var timestamp = "new";
      }
      console.log("alert_inbox_vm");
      fetch(get_vm_list, {
        body: JSON.stringify({
          time_diff: get_time_difference(),
          token: localStorage.dialer_token,
          from: "not_inbox",
          timestamp: timestamp,
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          if (result.result.length > 0) {
            /*var audio = new Audio('chin-up.mp3');
        audio.play();*/
            times = 300;
            flashtype = "VM";
            flashBadge("VM", "1000");
            // var audio = new Audio('chin-up.mp3');
            // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
            //   message: "play_audio",
            // });

            chrome.runtime.sendMessage({
              message: "play_audio",
            });
          }
        });
    }
  );
}
// get_voicemails();
function get_inbox_sms(timestamp, called_from) {
  chrome.storage.local.get(function (localStorage) {
    console.log("get_inbox_sms", timestamp);
    var new_msg_nums = [];
    if (localStorage["new_msg_nums"] != "") {
      new_msg_nums = JSON.parse(localStorage["new_msg_nums"]);
    }
    hide_view("refresh_inbox");
    show_view("refresh_inbox_spin");
    // update_span("inbox_head","Loading..."+sms_log_url);
    fetch(sms_log_url, {
      body: JSON.stringify({
        sid: localStorage.sid,
        token: localStorage.authtoken,
        number: localStorage.twilio_number,
        app_sid: app_sid,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((log_result) => {
        new_numbers_array = [];
        hide_view("refresh_inbox_spin");
        show_view("refresh_inbox");
        // update_span("inbox_head","Messages");
        sms_log_var = "";
        var length = log_result.length;
        if (length > 0) {
          chrome.storage.local.set({
            last_check_sms_timestamp: log_result[0]["timestamp"],
          });
          log_result.forEach(function (element, index) {
            numbers_array.push(element["number"]);
            var formattedTime = convert_timestamp(element["timestamp"], false);
            // console.log(parseInt(element["timestamp"]) , timestamp)
            if (parseInt(element["timestamp"]) > timestamp) {
              if (element["direction"] !== "outbound-api") {
                new_msg_nums.push(element["number"]);
              }
            }
            var date = formattedTime.split(" ");
            var time = date[1];
            date = date[0];
            var body = element["body"];
            if (body.length > 20) {
              body = body.substr(0, 18) + "...";
            }
            number = element["number"];
            name = number;
            var number_10 = "";
            if (number.length <= 12 || number.length >= 10) {
              number_10 = number.substr(number.length - 10);
            }
            if (localStorage[number_10] != undefined) {
              var name = localStorage[number_10];
            } else if (localStorage[number] != undefined) {
              var name = localStorage[number];
            } else {
              // console.log("array pushed");
              new_numbers_array.push(number);
              var name = number;
            }
            if (new_msg_nums.indexOf(element["number"]) > -1) {
              var message_icon = "style=display:inline";
            } else var message_icon = "style=display:none";
            if (
              localStorage["crm_type"] === null ||
              localStorage["crm_type"] == "select"
            ) {
              if (element["direction"] == "inbound") {
                sms_log_var +=
                  "<div class='list-group-item inbox_item' val='" +
                  number +
                  "' id = '" +
                  number +
                  "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                  number +
                  "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                  date +
                  " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                  time +
                  "</font></div><div class='inbox_name'><font>" +
                  body +
                  "</font></div><i class='fa fa-envelope-o' " +
                  message_icon +
                  "></i><img class='go_head' src='img/forward.png'></div>";
              } else {
                sms_log_var +=
                  "<div class='list-group-item inbox_item' val='" +
                  number +
                  "' id = '" +
                  number +
                  "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                  number +
                  "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                  date +
                  " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                  time +
                  "</font></div><div class='inbox_name'><font>" +
                  body +
                  "</font></div><i class='fa fa-envelope-o' " +
                  message_icon +
                  "></i><img class='go_head' src='img/forward.png'></div>";
              }
            } else {
              if (element["direction"] == "inbound") {
                if (localStorage[number_10] != undefined) {
                  name = localStorage[number_10];
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                } else if (localStorage[number] != undefined) {
                  name = localStorage[number];
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                } else {
                  name = number;
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                }
              } else {
                if (localStorage[number_10] != undefined) {
                  name = localStorage[number_10];
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                } else if (localStorage[number] != undefined) {
                  if (name.length < 22) name = localStorage[number];
                  else name = localStorage[number].substr(0, 19) + "...";
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                } else {
                  name = number;
                  sms_log_var +=
                    "<div class='list-group-item inbox_item' val='" +
                    number +
                    "' id = '" +
                    number +
                    "'><img class='user_png' src='img/user.png'><div class='inbox_log_num'><b><font size='2px'>" +
                    name +
                    "</font></b></div><div class='inbox_date'><font color='#C1C1C1'>" +
                    date +
                    " </font></div><div class='inbox_time'><font color='#C1C1C1'>" +
                    time +
                    "</font></div><div class='inbox_name'><font>" +
                    body +
                    "</font></div><i class='fa fa-envelope-o' " +
                    message_icon +
                    "></i><img class='go_head' src='img/forward.png'></div>";
                }
              }
            }
          });
          new_msg_nums = [...new Set(new_msg_nums)];
          chrome.storage.local.set({
            new_msg_nums: JSON.stringify(new_msg_nums),
          });
          // console.log("new_msg_nums",JSON.parse(localStorage["new_msg_nums"]));
          update_log("recent_inbox", sms_log_var);
        } else {
          var log_var =
            "<div class='list-group-item inbox_item' val=''><font size='3px' class='inbox_log_num'>No messages found.</font></div>";
          update_log("recent_inbox", log_var);
        }
        var i = 1;
        if (
          !(localStorage[new_numbers_array[i - 1]] != undefined) &&
          new_numbers_array.length > 0
        ) {
          // num_2_name();
        }
        function num_2_name() {
          function get_name() {
            // setTimeout(function () {    //  call a 3s setTimeout when the loop is called
            // check_call_hit(new_numbers_array[i - 1], "for_sms");

            i++; //  increment the counter
            if (i <= new_numbers_array.length) {
              //  if the counter < 10, call the loop function
              get_name(); //  ..  again which will trigger another
            } //  ..  setTimeout()
            // }, 1000)
          }
          get_name();
        }
      });
      var new_msg_nums_list = safe_json_parse(localStorage["new_msg_nums"], []);
      if (new_msg_nums_list.length == 0) {
        hide_view("not_open_msg");
      }
      else{
        show_view("not_open_msg");
        update_span("not_open_msg", new_msg_nums_list.length);
      }
    /*.fail(function(result){
    console.log("result",result["statusText"]);
    if(result["statusText"] == "error"){
      console.log("Please check Permissions in the chrome <br> are given to all Sites");
      notify_error("log_div","log","Please check Permissions in the chrome <br> extension are given to all Sites. <a id='open_permissions' href='#'>Help</a> ");
    }
   });*/
  });
}
function open_extension_help() {
  window_open(help_url + "?help=get_permission");
}
function onlyUnique(value, index, self) {
  return self.indexOf(value) === index;
}
function safe_json_parse(value, fallback) {
  try {
    if (value === undefined || value === null || value === "") return fallback;
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
}
function open_single_msg(number) {
  chrome.storage.local.get(function (localStorage) {
    var new_msg_nums = safe_json_parse(localStorage["new_msg_nums"], []);
    new_msg_nums = new_msg_nums.filter(onlyUnique);
    if ((key = new_msg_nums.indexOf(number)) > -1) {
      new_msg_nums.splice(key, 1);
    }
    console.log(new_msg_nums);
    chrome.storage.local.set({ new_msg_nums: JSON.stringify(new_msg_nums) });
    console.log(new_msg_nums);
    update_ui("show_msg");
    show_view("loading");
    hide_view("message-list");
    if (
      !localStorage["crm_type"] != undefined ||
      localStorage["crm_type"] == "select"
    ) {
      hide_view("open_crm_page");
    } else {
      show_view("open_crm_page");
    }
    update_span("msg_to_number", number);
    og_number = number;
    number = number.substr(number.length - 10);

    if (
      (!localStorage["crm_type"] != undefined ||
        localStorage["crm_type"] !== "select") &&
      !localStorage[og_number] != undefined &&
      localStorage[number] != undefined
    ) {
      update_span("msg_to_name", og_number);
    } else {
      if (localStorage[number] != undefined) {
        if (localStorage[number].length < 17)
          update_span("msg_to_name", localStorage[number]);
        else
          update_span(
            "msg_to_name",
            localStorage[number].substr(0, 14) + "..."
          );
      } else {
        console.log("og_number", og_number, number);
        if (!localStorage[og_number] != undefined) {
          chrome.storage.local.set({ og_number: og_number });
          update_span("msg_to_name", og_number);
        } else {
          if (localStorage[og_number].length < 17)
            update_span("msg_to_name", localStorage[og_number]);
          else
            update_span(
              "msg_to_name",
              localStorage[og_number].substr(0, 13) + "..."
            );
        }
      }
    }
    fetch(get_single_msg, {
      body: JSON.stringify({
        time_diff: get_time_difference(),
        number: og_number,
        sid: localStorage.sid,
        token: localStorage.authtoken,
        twilio_number: localStorage.twilio_number,
        app_sid: app_sid,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        hide_view("loading");
        show_view("message-list");
        update_log("message-list", result.html);
      });
  });
}

/**************************************************** Auto dialing list *****************************************************/
function back_to_dialing() {
  update_ui(state);
}
function auto_dialer_list() {
  console.log(state);
  update_ui("auto_dialer_list");
  var auto_dial_var = "";
  var new_numbers_array = [];
  if (Incall.length === 0) {
    if (connection != undefined && connection._status == "open") {
    } else {
      state = "ready";
    }
    hide_view("pause_auto_dial");
    hide_view("unpause_auto_dial");
    hide_view("delete_auto_dial");
    hide_view("start_auto_dial");
    update_span("dialer_list", auto_dial_var);
  } else {
    chrome.storage.local.get(function (localStorage) {
      hide_view("add_numbers");
      show_view("delete_auto_dial");
      if (auto_call == "paused") {
        hide_view("pause_auto_dial");
        show_view("unpause_auto_dial");
      } else {
        hide_view("unpause_auto_dial");
        show_view("pause_auto_dial");
      }
      var dialer_list = Incall;
      dialer_list.forEach(function (element, index) {
        to_number = element.trim();
        console.log(to_number+"to_number");
        // to_number = modify_number(to_number);
        body = to_number;
        if (!localStorage[to_number] != undefined) {
          new_numbers_array.push(to_number);
          auto_dial_var +=
            "<div class='list-group-item dialer_item' id = 'dialer_" +
            index +
            "'><div class='dialer_Number'  id = 'dialer_" +
            to_number +
            "'><font><b>" +
            body +
            "</b></font></div><div class = 'trash_item' style='top:0px;' id = '" +
            index +
            "'><img src='img/delete.png'></img></div></div>";
        } else {
          body = localStorage[to_number];
          if (body.length > 18) {
            body = body.substr(0, 15) + "...";
          }
          auto_dial_var +=
            "<div class='list-group-item dialer_item' id = 'dialer_" +
            index +
            "'><div class='dialer_Number' id = 'dialer_" +
            to_number +
            "'><font><b>" +
            body +
            "</b> - " +
            to_number +
            "</font></div><div class = 'trash_item' style='top:0px;' id = '" +
            index +
            "'><img src='img/delete.png'></img></div></div>";
        }
      });
      console.log("auto_dial_var", auto_dial_var);
      var i = 1;
      if (new_numbers_array.length > 0) {
        if (
          !localStorage["crm_type"] != undefined &&
          localStorage["crm_type"] !== "select"
        ) {
          num_2_name();
        }
      }
      function num_2_name() {
        function get_name() {
          check_call_hit(new_numbers_array[i - 1], "for_auto_dialer");
          i++; //  increment the counter
          if (i <= new_numbers_array.length) {
            //  if the counter < 10, call the loop function
            get_name(); //  ..  again which will trigger another
          } //  ..  setTimeout()
        }
        get_name();
      }
      update_span("dialer_list", auto_dial_var);
    });
  }
}
function delete_dialer_item(index) {
  Incall.splice(index, 1);
  auto_dial_loop();
}
function delete_dialer_list() {
  sendAnalyticsUsage("delete_dialer_list");
  Incall = [];
  auto_dial_loop();
}
function add_dialer_list() {
  sendAnalyticsUsage("add_auto_dialer");
  current_page = "auto_dialer_list";
  update_ui("add_dialer_list");
  auto_dial_loop();
}
function added_dialer_list(numbers) {
  var numbers = numbers.split("\n").join(",");
  numbers = numbers.split("<br>").join(",");
  numbers = numbers.split(",");
  console.log("added_dialer_list numbers", numbers);
  console.log(incoming_number, outgoing_number);

  if (incoming_number == "" && outgoing_number == "") {
    call(numbers[0], "from_call_auto");
    for (var i = 1; i < numbers.length; i++) {
      if (numbers[i].length > 9) Incall.push(numbers[i]);
    }
  } else {
    for (var i = 0; i < numbers.length; i++) {
      if (numbers[i].length > 9) Incall.push(numbers[i]);
    }
  }
  auto_dialer_list();
}

/***************************************************************  Voicemail list ************************************************************/
function IN_voicemails() {
  state = "voicemail";
  update_ui(state);
  sendAnalyticsUsage("Voicemail_page");
  // chrome.storage.local.set({
  //   last_check_vm_timestamp: Date.now(),
  // });
  show_view("refresh_vm_inbox_spin");
  hide_view("not_open_vm");
}

function get_open_voicemails() {
  hide_view("refresh_vm_inbox");
  chrome.storage.local.get(function (localStorage) {
    fetch(get_vm_list, {
      body: JSON.stringify({
        time_diff: get_time_difference(),
        token: localStorage.dialer_token,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((vm_log_result) => {
        if (localStorage["voicemails_num"] != 0) {
          voicemails_num = localStorage["voicemails_num"];
        }
        else{
          voicemails_num=0;
        }
        if (vm_log_result.result) {
          var vm_log = vm_log_result.result;
          var length = vm_log.length;
          if (length > 0) {
          vm_log.forEach(function (element, index) {
            // console.log(localStorage["last_check_vm_timestamp"]/1000,element["timestamp"]);
            if((localStorage["last_check_vm_timestamp"]/1000)<element["timestamp"]){
              voicemails_num=voicemails_num+1;
            }})
          }
          localStorage["voicemails_num"]=voicemails_num;
          console.log("voicemails_num",voicemails_num);
          if(localStorage["voicemails_num"]==0){
            hide_view("not_open_vm");
          }
          else{
            show_view("not_open_vm");
            update_span("not_open_vm",localStorage["voicemails_num"]);
          }
        }
      })
    })
  }
    

function get_voicemails() {
  hide_view("refresh_vm_inbox");
  chrome.storage.local.get(function (localStorage) {
    fetch(get_vm_list, {
      body: JSON.stringify({
        time_diff: get_time_difference(),
        token: localStorage.dialer_token,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((vm_log_result) => {
        if (flashtype == "VM") times = 0;
        hide_view("refresh_vm_inbox_spin");
        show_view("refresh_vm_inbox");
        var vm_log_var = "";
        var name = "";
        var new_numbers_array = [];
        if (vm_log_result.result) {
          var vm_log = vm_log_result.result;
          var length = vm_log.length;
          if (length > 0) {
            // localStorage["last_check_vm_timestamp"] = vm_log[0].timestamp;
            vm_log.forEach(function (element, index) {
              body =
                '<audio controls controlsList = "nodownload" id="vm_audio" ><source src="' +
                element["url"] +
                '" /></audio>';
              var number = element["Number"];
              var ind = element["index"];
              var number_10 = number;
              var formattedTime = convert_timestamp(
                element["timestamp"],
                false
              );
              if (number.length <= 12 || number.length >= 10) {
                number_10 = number.substr(number.length - 10);
              }
              if (
                localStorage["crm_type"] == "select" ||
                localStorage["crm_type"] == ""
              ) {
                vm_log_var +=
                  "<div class='list-group-item vm_inbox_item' ><div id='vm_" +
                  number +
                  "' class='vm_log_num'><img src = 'img/call_icon.png'></div><b><div class='vm_log_number' id='vm_log'" +
                  number +
                  ">" +
                  number +
                  "</div></b><div class='vm_time'><font color='#C3C1C1'>" +
                  formattedTime +
                  " </font></div><a href = '" +
                  element["url"] +
                  "' download><img src='img/download.png' class='vm_download' title='Download voicemail'></a><div class = 'trash_vm' id = '" +
                  ind +
                  "'><img src='img/delete.png' class='fa_trash' title='Delete voicemail'></i></div><div class='vm_body'><font>" +
                  body +
                  "</font></div></div>";
              } else {
                if (localStorage[number_10] != undefined) {
                  name = localStorage[number_10];
                  vm_log_var +=
                    "<div class='list-group-item vm_inbox_item' ><div id='vm_" +
                    number +
                    "' class='vm_log_num'><img src = 'img/call_icon.png'></div><b><div class='vm_log_number' id='vm_log'" +
                    number +
                    ">" +
                    name +
                    "</div></b><div class='vm_time'><font color='#C3C1C1'>" +
                    formattedTime +
                    " </font></div><a href = '" +
                    element["url"] +
                    "' download><img src='img/download.png' class='vm_download' title='Download voicemail'></a><div class = 'trash_vm' id = '" +
                    ind +
                    "'><img src='img/delete.png' class='fa_trash' title='Delete voicemail'></i></div><div class='vm_body'><font>" +
                    body +
                    "</font></div><div id='vm_" +
                    number +
                    "_open_crm' class='vm_open_crm'><img src = 'img/crm.png'></div></div>";
                } else if (localStorage[number] != undefined) {
                  name = localStorage[number];
                } else {
                  new_numbers_array.push(number_10);
                  vm_log_var +=
                    "<div class='list-group-item vm_inbox_item' ><div id='vm_" +
                    number +
                    "' class='vm_log_num'><img src = 'img/call_icon.png'></div><b><div class='vm_log_number' id='vm_log'" +
                    number +
                    ">" +
                    number +
                    "</div></b><div class='vm_time'><font color='#C3C1C1'>" +
                    formattedTime +
                    " </font></div><a href = '" +
                    element["url"] +
                    "' download><img src='img/download.png' class='vm_download' title='Download voicemail'></a><div class = 'trash_vm' id = '" +
                    ind +
                    "'><img src='img/delete.png' class='fa_trash' title='Delete voicemail'></i></div><div class='vm_body'><font>" +
                    body +
                    "</font></div><div id='vm_" +
                    number +
                    "_open_crm' class='vm_open_crm'><img src = 'img/crm.png'></div></div>";
                }
              }
            });
          }
          update_log("vm_inbox", vm_log_var);
          var i = 1;
          if (new_numbers_array.length > 0) {
            if (
              localStorage["crm_type"] != undefined &&
              localStorage["crm_type"] !== "select"
            ) {
              // num_2_name();
            }
          }
          function num_2_name() {
            function get_name() {
              // setTimeout(function () {
              check_call_hit(new_numbers_array[i - 1], "for_vm");
              i++; //  increment the counter
              if (i <= new_numbers_array.length) {
                //  if the counter < 10, call the loop function
                get_name(); //  ..  again which will trigger another
              } else {
                console.log("set");
              } //  ..  setTimeout()
              // }, 1000)
            }
            get_name();
          }
        } else {
          vm_log_var +=
            "<div class='list-group-item vm_inbox_item' ><b>No Voicemails found</b></div>";
          update_log("vm_inbox", vm_log_var);
        }
      }); /*.fail(function(result){
              console.log("result",result["statusText"]);
              if(result["statusText"] == "error"){
                console.log("Please check Permissions in the chrome <br> are given to all Sites");
                notify_error("log_div","log","Please check Permissions in the chrome <br> extension are given to all Sites. <a id='open_permissions' href='#'>Help</a> ");
              }
           });*/
  });
}

function delete_vm(index) {
  fetch(trash_vm, {
    method: "POST",
    body: JSON.stringify({ index: index }),
  })
    .then((respons) => {
      respons.json();
      show_view("log_div_green");
      update_log("log_green","Sucessfully deleted");
      setTimeout(() => {
        hide_view("log_div_green");
      }, 1000);
    })
    .then((vm_log_result) => {});
}
function refresh_vm_inbox() {
  hide_view("refresh_vm_inbox");
  show_view("refresh_vm_inbox_spin");
  get_voicemails();
}
/***************************************************************  Templates list ************************************************************/
function create_template() {
  if (update_template != "") save_template(update_template);
  import_template(back);
  update_template = "";
}
function update_templates() {
  import_template(back);
  update_template = "";
}
function import_template(str) {
  update_ui("templates");
  var template_log_var = "";
  chrome.storage.local.get(["saved_template"], function (localStorage) {
    if (localStorage["saved_template"] == undefined) {
      if (str == "from_sms") {
        back = "from_sms";
        hide_view("back_to_left_write_msg");
        hide_view("back_to_generals_setting_template");
        show_view("back_to_left_sms");
      } else if (str == "from_write_msg") {
        back = "from_write_msg";
        hide_view("back_to_left_sms");
        hide_view("back_to_generals_setting_template");
        show_view("back_to_left_write_msg");
      } else {
        back = "from_settings";
        hide_view("back_to_left_sms");
        hide_view("back_to_left_write_msg");
        show_view("back_to_generals_setting_template");
      }
      template_log_var = "No templates are saved";
    } else {
      var templates = JSON.parse(localStorage["saved_template"]);
      templates.forEach(function (element, index) {
        body = element;
        if (body != null) {
          if (body.length > 18) {
            body = body.substr(0, 15) + "...";
          }
          if (str == "from_sms") {
            back = "from_sms";
            template_log_var += `<div class='list-group-item import_item' >
                <div class='Message' id = 'template_${index}'>
                  <span title='${element}'>${body}</span>
                </div>
                <div class = 'update_item' id='update_${index}'>UPDATE</div>
                <div class = 'trash_item' id = '${index}'>
                  <img src='img/delete.png'></img>
                </div>
              </div>`;
            hide_view("back_to_left_write_msg");
            hide_view("back_to_generals_setting_template");
            show_view("back_to_left_sms");
          } else if (str == "from_write_msg") {
            back = "from_write_msg";
            template_log_var += `<div class='list-group-item import_item' >
                <div class='Message' id = 'template_write_msg_${index}'>
                  <span title='${element}'>${body}</span>
                </div>
                <div class = 'update_item' id='update_${index}'>UPDATE</div>
                <div class = 'trash_item' id = '${index}'>
                  <img src='img/delete.png'></img>
                </div>
              </div>`;
            hide_view("back_to_left_sms");
            hide_view("back_to_generals_setting_template");
            show_view("back_to_left_write_msg");
          } else {
            back = "from_settings";
            template_log_var += `<div class='list-group-item import_item' >
                <div class='Message' id = 'template_write_msg_${index}'>
                  <span title='${element}'>${body}</span>
                </div>
                <div class = 'update_item' id='update_${index}'>UPDATE</div>
                <div class = 'trash_item' id = '${index}'>
                  <img src='img/delete.png'></img>
                </div>
              </div>`;
            hide_view("back_to_left_write_msg");
            hide_view("back_to_left_sms");
            show_view("back_to_generals_setting_template");
          }
        }
      });
    }
    update_log("saved_templates", template_log_var);
  });
}
function delete_template(index) {
  chrome.storage.local.get(["saved_template"], function (localStorage) {
    var templates = JSON.parse(localStorage["saved_template"]);
    update_template = templates[index];
    templates.splice(index, 1);
    chrome.storage.local.set({ saved_template: JSON.stringify(templates) });
    import_template(back);
  });
}

function get_body(str) {
  chrome.storage.local.get(["saved_template"], async function (localStorage) {
    var index = str.replace("template_", "");
    if (str.search("write_msg") != -1) {
      var index = index.replace("write_msg_", "");
      var templates = await JSON.parse(localStorage.saved_template);
      update_ui("create_msg");
    } else {
      update_ui("show_msg");
      var templates = await JSON.parse(localStorage.saved_template);
      scroll_down("message-list-wrapper");
    }
    console.log(templates[index]);
    return templates[index];
  });
}
function save_template(body) {
  sendAnalyticsUsage("Saving_templates");
  chrome.storage.local.get(["saved_template"], function (localStorage) {
    if (!(localStorage["saved_template"] != undefined)) {
      var content = [];
      content.push(body);
      chrome.storage.local.set({ saved_template: JSON.stringify(content) });
    } else {
      var templates = JSON.parse(localStorage.saved_template);
      if (templates.indexOf(body) == -1) {
        templates.push(body);
      }
      chrome.storage.local.set({ saved_template: JSON.stringify(templates) });
    }
  });
}
/***************************************************************  Settings checkedbox ************************************************************/
function hit_on_ring(checked) {
  if (checked == "checked") chrome.storage.local.set({ hit_on_ring: "true" });
  else chrome.storage.local.set({ hit_on_ring: "false" });
}
// function update_record_status(status){
//   $.ajax({
//     url:record_set_url,
//     data:{status:status,number:localStorage["twilio_number"]},
//     type:"POST"
//   }).done(function(result){
//     console.log("result",result);
//   })
// }
function crm_write_notes(checked) {
  if (checked == "checked") {
    chrome.storage.local.set({ crm_write_notes: "true" });
    set_sms_url();
  } else {
    chrome.storage.local.set({ crm_write_notes: "false" });
  }
  chrome.storage.local.get(["sid", "crm_write_notes"], function (localStorage) {
    fetch(save_crm_to_database_url, {
      body: JSON.stringify({
        sid: localStorage["sid"],
        action: "update_notes",
        update_crm_notes: localStorage["crm_write_notes"],
        app_sid: app_sid,
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log("result", result);
      });
  });
}
/***************************************************************  Set SMS Url when to add notes ************************************************************/
function set_sms_url() {
  chrome.storage.local.get(
    ["identity", "sid", "authtoken", "twilio_number"],
    function (localStorage) {
      fetch(set_twilio_sms_url, {
        body: JSON.stringify({
          client: localStorage["identity"],
          sid: localStorage["sid"],
          token: localStorage["authtoken"],
          number: localStorage["twilio_number"],
          app_sid: app_sid,
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          console.log("result", result);
        });
    }
  );
}
function back_to_sms() {
  update_ui("show_msg");
  scroll_down("message-list-wrapper");
}
function back_to_write_msg() {
  update_ui("create_msg");
}

/***************************************************************  Send Message ************************************************************/
function send_msg(to_number, msg_body, from, create) {
  chrome.storage.local.get(
    [
      "identity",
      "sid",
      "authtoken",
      "twilio_number",
      "usr_email",
      "usr_email",
      "last_check_sms_timestamp",
    ],
    function (localStorage) {
      if(!Array.isArray(to_number)){
        to_number=[to_number];
      }
      if (
        extension == "ecaljehngdobkbnbijajllkbgfnadoji" &&
        localStorage["activate_code"] == "OfO7j"
      ) {
        var data = {
          to_number: to_number,
          body: msg_body,
          from_number: localStorage.twilio_number,
          sid: localStorage.sid,
          token: localStorage.authtoken,
          user: "test_user",
          email: localStorage["usr_email"],
          unique_id: localStorage["unique_id"],
          app_sid: app_sid,
        };
      } else
        var data = {
          to_number: to_number,
          body: msg_body,
          from_number: localStorage.twilio_number,
          sid: localStorage.sid,
          token: localStorage.authtoken,
          app_sid: app_sid,
        };
      fetch(send_msg_url, {
        body: JSON.stringify(data),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          // changes
          if (result.status == "success") {
            add_crm_notes(
              localStorage["twilio_number"],
              to_number,
              "SMS",
              msg_body,
              "Outbound"
            );
            sendAnalyticsUsage("Send_Message");
            if (from == "write_msg") {
              show_view("log_div_black");
              update_log("log_black", "Sending message.");
              update_value("msg_to_num", "");
              update_span("message_content", "");
              state = "inbox";
              update_ui(state);
              update_log("log_black", "Message sent.");
              chrome.alarms.create("hide_view_log_blk", {
                when: Date.now() + 1000,
              });
              // setTimeout(function(){hide_view("log_div_black");},500);
              var timestamp = localStorage["last_check_sms_timestamp"];
              get_inbox_sms(timestamp, "inbox");
            } else {
              if (msg_body > 8) {
                var className = "from-me-left";
              } else {
                var className = "from-me-right";
              }
              var show_timeline = false;
              if (create == "create") {
                show_timeline = true;
              }
              self.clients.matchAll().then((clients) => {
                clients.forEach((client) =>
                  client.postMessage({
                    type: "appendChild",
                    id: "message-list",
                    show_timeline: show_timeline,
                    className: className,
                    msg_body: msg_body,
                  })
                );
              });
            }
            update_span("message_content", "");
            scroll_down("message-list-wrapper");
          } else {
            notify_user("log_div", "log", result);
          }
        });
    }
  );
}
function get_current_time() {
  var dt = new Date();
  var yr = dt.getFullYear();
  var mn = dt.getMonth() + 1;
  var dy = dt.getDate();
  var hr = dt.getHours();
  var mint = dt.getMinutes();
  if (mint < 10) {
    mint = "0" + mint;
  }
  var tim = "" + yr + "-" + mn + "-" + dy + " " + hr + ":" + mint;
  return tim;
}
function get_current_time_nodate() {
  var dt = new Date();
  var yr = dt.getFullYear();
  var mn = dt.getMonth() + 1;
  var dy = dt.getDate();
  var hr = dt.getHours();
  var mint = dt.getMinutes();
  if (mint < 10) {
    mint = "0" + mint;
  }
  var tim = "" + hr + ":" + mint;
  return tim;
}
function convert_timestamp(timestamp, time = true) {
  var date = new Date(timestamp * 1000);
  var y = date.getFullYear();
  y = y.toString().substring(y.toString().length - 2);
  //getmonth starts from 0. so we need to add 1 to the function
  var m = date.getMonth() + 1;
  var d = date.getDate();
  var h = date.getHours();
  var min = date.getMinutes();
  if (min < 10) {
    min = "0" + min;
  }
  if (h < 10) {
    h = "0" + h;
  }
  if (d < 10) {
    d = "0" + d;
  }
  if (m < 10) {
    m = "0" + m;
  }
  var formattedTime = "" + m + "/" + d + "/" + y + " " + h + ":" + min;
  return formattedTime;
}
function check_number(key_value) {
  if (!isNaN(key_value)) {
    chrome.storage.local.remove([key_value]);
  }
}

/***************************************************************  Open Help page on chrome ************************************************************/
function help_open(help_id) {
  switch (help_id) {
    case "help_crm_detail":
    case "help_crm":
    case "crm_help_set": {
      window_open(help_url + "?help=crm");
      break;
    }
    case "crm_hit_help":
    case "crm_hit_help_set": {
      window_open(help_url + "?help=hit_crm");
      break;
    }
    case "help_crm_domain":
    case "domain_url_help":
    case "domain_url_help_set": {
      window_open(help_url + "?help=domain");
      break;
    }
    case "sid_url_help":
    case "help_sid_token":
      window_open(help_url + "?help=sid");
      break;
    case "token_url_help":
      window_open(help_url + "?help=token");
      break;
    case "help_client_name":
    case "client_url_help":
      window_open(help_url + "?help=client_name");
      break;
    case "default_number_help":
    case "help_set_default_number":
      window_open(help_url + "?help=default_num");
      break;
    case "help_easy_click":
    case "click_to":
    case "click_to_set":
      window_open(help_url + "?help=click_to");
      break;
    case "help_agile_crm":
    case "agile_crm":
    case "agile_crm_set":
      window_open(help_url + "?help=agile_crm");
      break;
    case "help_insightly_crm":
    case "insightly_crm":
    case "insightly_crm_set":
      window_open(help_url + "?help=insightly_crm");
      break;
    case "help_zoho_crm":
    case "zoho_crm":
    case "zoho_crm_set":
      window_open(help_url + "?help=zoho_crm");
      break;
    case "help_dynamic_crm":
    case "dynamic_crm":
    case "dynamic_crm_set":
      window_open(help_url + "?help=dynamic_crm");
      break;
    case "help_sugar_crm":
    case "sugar_crm":
    case "sugar_crm_set":
      window_open(help_url + "?help=sugar_crm");
      break;
    case "help_freshsales_crm":
    case "freshsales_crm":
    case "freshsales_crm_set":
      window_open(help_url + "?help=freshsales_crm");
      break;
    case "help_hubspot_crm":
    case "hubspot_crm":
    case "hubspot_crm_set":
      window_open(help_url + "?help=hubspot_crm");
      break;
    case "help_podio_crm":
    case "podio_crm":
    case "podio_crm_set":
      window_open(help_url + "?help=podio_crm");
      break;
    case "help_zendesk":
    case "zendesk_crm":
    case "zendesk_crm_set":
      window_open(help_url + "?help=zendesk");
      break;
    case "help_followupboss":
    case "followupboss_crm":
    case "followupboss_crm_set":
      window_open(help_url + "?help=followupboss");
      break;
    case "help_pipedrive":
    case "pipedrive_crm":
    case "pipedrive_crm_set":
      window.open(help_url + "?help=pipedrive");
      break;
    case "help_monday":
    case "monday_crm":
    case "monday_crm_set":
      window_open(help_url + "?help=monday");
      break;
    case "help_manual_script":
    case "manual_crm":
    case "manual_crm_set":
      window_open(help_url + "?help=manual_crm");
      break;
    case "help_exten_setup":
      window.open(help_url);
      break;
    case "voice_drop":
    case "help_voicedrop":
      window_open(help_url + "?help=voice_drop");
      break;
    case "auto_dial_help":
    case "help_auto_dial":
      window_open(help_url + "?help=auto_dial");
      break;
    case "enter_num_auto_dial_help":
    case "help_enter_num_auto_dial_help":
      window_open(help_url + "?help=auto_dial_num");
      break;
    case "cid":
    case "help_caller_id":
      window_open(help_url + "?help=cid");
      break;
    case "help_route_cid":
    case "route_cid":
      window_open(help_url + "?help=route_cid");
      break;
    case "key_shortcut_help":
    case "help_shortcut_keys":
      window_open(help_url + "?help=shortcut_keys");
      break;
    case "help_enterprise_act":
      window_open(help_url + "?help=activation_code_help");
      break;
    case "call_forward_help":
    case "help_callforward":
      window_open(help_url + "?help=callforward");
      break;
    default:
      window_open(help_url + "?help=" + help_id);
      break;
  }
  return true;
}

/***************************************************************  Update buttoms at the bottom ************************************************************/

function update_bottom_buttons(state) {
  switch (state) {
    case "settings":
      hide_view("bottom_button_log_select");
      show_view("bottom_button_log");
      hide_view("bottom_button_home_select");
      show_view("bottom_button_home");
      hide_view("bottom_button_settings");
      show_view("bottom_button_settings_select");
      show_view("bottom_button_inbox");
      hide_view("bottom_button_inbox_select");
      show_view("bottom_button_vm");
      hide_view("bottom_button_select_vm");
      break;
    case "ready":
      hide_view("bottom_button_log_select");
      show_view("bottom_button_log");
      show_view("bottom_button_home_select");
      hide_view("bottom_button_home");
      show_view("bottom_button_settings");
      hide_view("bottom_button_settings_select");
      show_view("bottom_button_inbox");
      hide_view("bottom_button_inbox_select");
      show_view("bottom_button_vm");
      hide_view("bottom_button_select_vm");
      break;
    case "call_log":
      show_view("bottom_button_log_select");
      hide_view("bottom_button_log");
      hide_view("bottom_button_home_select");
      show_view("bottom_button_home");
      show_view("bottom_button_settings");
      hide_view("bottom_button_settings_select");
      show_view("bottom_button_inbox");
      hide_view("bottom_button_inbox_select");
      show_view("bottom_button_vm");
      hide_view("bottom_button_select_vm");
      break;
    case "inbox":
      hide_view("bottom_button_log_select");
      show_view("bottom_button_log");
      hide_view("bottom_button_home_select");
      show_view("bottom_button_home");
      show_view("bottom_button_settings");
      hide_view("bottom_button_settings_select");
      hide_view("bottom_button_inbox");
      show_view("bottom_button_inbox_select");
      show_view("bottom_button_vm");
      hide_view("bottom_button_select_vm");
      break;
    case "voicemail":
      hide_view("bottom_button_log_select");
      show_view("bottom_button_log");
      hide_view("bottom_button_home_select");
      show_view("bottom_button_home");
      show_view("bottom_button_settings");
      hide_view("bottom_button_settings_select");
      show_view("bottom_button_inbox");
      hide_view("bottom_button_inbox_select");
      hide_view("bottom_button_vm");
      show_view("bottom_button_select_vm");
      break;
  }
}
function expiry_buttons(id) {
  if (id == "go_reniew") {
    update_user_action("license_expired", "purchase button clicked.");
    sendAnalyticsUsage("purchased_button_clicked");
    reniew_license = "check_reniew";
    console.log("reniew state changes to " + reniew_license);
    getLicense();
    chrome.storage.local.get(["usr_email"], function (localStorage) {
      if (
        localStorage["usr_email"] &&
        localStorage["extension_type"] != "sub_acc_user"
      ) {
        window_open(
          "http://localhost:3000/dialer/?email=" + localStorage["usr_email"]
        );
      } else if (
        localStorage["usr_email"] &&
        localStorage["extension_type"] == "sub_acc_user"
      ) {
        window_open(
          "http://localhost:3000/twilio_call_ext_server/payment/?extension_type=" +
            localStorage["extension_type"] +
            "&email=" +
            localStorage["usr_email"]
        );
      }
    });
  } else {
    update_user_action(
      "license_expired",
      "continue button clicked after purchase."
    );
    reniew_license = "go_reniew";
    console.log("reniew state changes to " + reniew_license);
    getLicense();
  }
}

function live_support(data){
  // update_user_action("live support", "live button clicked.");
  window_open("http://localhost:3000/support");
}

/***************************************************************  Update UI ************************************************************/
function update_ui(update_state) {
  if (
    update_state == "chrome_sign_in" ||
    update_state == "enterprise_login_screen" ||
    update_state == "login_screen" ||
    update_state == "register_page" ||
    update_state == "unregistered"
  ) {
    update_state = "ready";
    state = "ready";
  }
  console.trace();
  if (incoming_number != undefined && incoming_number != "") {
    chrome.storage.local.set({ incoming_number: incoming_number });
  } else if (outgoing_number != undefined && outgoing_number != "") {
    chrome.storage.local.set({ outgoing_number: outgoing_number });
  }
  chrome.storage.local.get(function (localStorage) {
    console.log("update_state", update_state);
    if (
      update_state == "ready" &&
      connection != undefined &&
      connection._status == "open"
    ) {
      console.log("connection", connection);
      console.log("connection._status", connection._status);
      update_ui("dialing");
    } else {
      if (
        !localStorage["setup_finished"] != undefined &&
        localStorage["usr_email"] != undefined &&
        state == ""
      ) {
        if (state != "unregistered" || localStorage["usr_email"] != undefined)
          update_user_action(state, "no action");
      }
      if (state == "ready" && !localStorage["setup_finished"] != undefined)
        localStorage["setup_finished"] = true;

      if (
        (localStorage["twiliocallislicensed"] == "true" &&
          localStorage["already_exist"] != "true" &&
          localStorage["already_exist"] != true) ||
        help_state != "general_setting" ||
        update_state == "get_help" ||
        update_state == "Already_exist" ||
        update_state == "help_video" ||
        update_state == "open_feedback" ||
        update_state == "activation_page" ||
        (extension == "ecaljehngdobkbnbijajllkbgfnadoji" &&
          update_state == "enterprise_login_screen")
      ) {
        switch (update_state) {
          case "enterprise_login_screen":
            if (extension == "ecaljehngdobkbnbijajllkbgfnadoji") {
              if (
                localStorage["usr_email"] != undefined &&
                localStorage["usr_email"] != ""
              ) {
                hide_view("Already_exist");
                hide_view("open_add_call_transfer");
                show_view("enterprise_login_screen");
                hide_view("enterprise_account");
                hide_view("get_help");
                hide_view("reset_confirmation");
                hide_view("auto_dialer_list");
                hide_view("voicemail");
                hide_view("templates");
                hide_view("write_msg");
                hide_view("inbox");
                hide_view("microphone_permission");
                hide_view("expired_license");
                hide_view("google_sign_in");
                hide_view("loading_label");
                hide_view("status");
                hide_view("dial_num");
                hide_view("login_screen");
                hide_view("call_screen");
                hide_view("select_number");
                hide_view("settings_screen");
                hide_view("ask_url");
                hide_view("ask_general");
                hide_view("ask_voicemail");
                hide_view("phone");
                hide_view("call_log");
                hide_view("show_msg");
                hide_view("bottom_buttons");
                hide_view("voice_mail_record");
                hide_view("voice_mail_record_screen");
                hide_view("new_write_template");
                hide_view("login_screen");
                hide_view("call_transfer");
                hide_view("select_client");
              } else {
                update_ui("chrome_sign_in");
              }
            }
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "license_expired":
            hide_view("Already_exist");
            console.log(localStorage["usr_email"]);
            if(!localStorage["usr_email"])
            {
              get_user_email();
            }
            if (
              !localStorage["usr_email"] &&
              localStorage["license_expiry"] != undefined
            ) {
              update_ui("chrome_sign_in");
            }
            if (extension == "ecaljehngdobkbnbijajllkbgfnadoji") {
              state = "enterprise_login_screen";
              update_ui("enterprise_login_screen");
              break;
            }
            hide_view("enterprise_login_screen");
            hide_view("enterprise_account");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            show_view("expired_license");
            if (reniew_license == "go_reniew") {
              show_view("go_reniew");
              hide_view("check_reniew");
            } else {
              show_view("check_reniew");
              hide_view("go_reniew");
            }
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("bottom_buttons");
            hide_view("show_msg");
            hide_view("voice_mail_record");
            hide_view("call_transfer");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "Already_exist":
            if (extension == "ecaljehngdobkbnbijajllkbgfnadoji") {
              state = "enterprise_login_screen";
              update_ui("enterprise_login_screen");
              break;
            }
            hide_view("enterprise_login_screen");
            hide_view("enterprise_account");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            if (reniew_license == "go_reniew") {
              show_view("go_reniew");
              hide_view("check_reniew");
            } else {
              show_view("check_reniew");
              hide_view("go_reniew");
            }
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("open_add_call_transfer");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("bottom_buttons");
            hide_view("show_msg");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            show_view("Already_exist");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "enter_client":
            hide_view("Already_exist");
            hide_view("open_add_call_transfer");
            hide_view("register_page");
            hide_view("enterprise_account");
            hide_view("enterprise_login_screen");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("login_screen");
            hide_view("call_transfer");
            hide_view("select_client");
            hide_view("area_code");
            hide_view("purchase_number");
            show_view("enter_client");
            break;
          case "register_page":
            hide_view("Already_exist");
            hide_view("open_add_call_transfer");
            show_view("register_page");
            hide_view("enterprise_account");
            hide_view("enterprise_login_screen");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("login_screen");
            hide_view("call_transfer");
            hide_view("select_client");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "activation_page":
            hide_view("Already_exist");
            hide_view("presence_status");
            hide_view("register_page");
            show_view("enterprise_account");
            hide_view("enterprise_login_screen");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("login_screen");
            hide_view("call_transfer");
            hide_view("select_client");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "select_client":
            hide_view("Already_exist");
            hide_view("presence_status");
            hide_view("register_page");
            hide_view("enterprise_account");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("enterprise_login_screen");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("login_screen");
            show_view("select_client");
            hide_view("call_transfer");
            append_list("client_list", avl_cli_list);
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "permission":
            hide_view("Already_exist");
            hide_view("presence_status");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("open_add_call_transfer");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            show_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("enterprise_login_screen");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("call_transfer");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "chrome_sign_in":
            hide_view("Already_exist");
            hide_view("presence_status");
            sendAnalyticsUsage("chrome_sign_in");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("open_add_call_transfer");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            show_view("google_sign_in");
            extensionIconSettings(
              { color: [255, 0, 0, 230] },
              "?",
              "Please sign in to chrome."
            );
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("enterprise_login_screen");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("call_transfer");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "area_code":
            hide_view("Already_exist");
            hide_view("presence_status");
            sendAnalyticsUsage("chrome_sign_in");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("open_add_call_transfer");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            extensionIconSettings(
              { color: [255, 0, 0, 230] },
              "?",
              "Please sign in to chrome."
            );
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("enterprise_login_screen");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("call_transfer");
            hide_view("new_write_template");
            show_view("area_code");
            hide_view("purchase_number");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "purchase_number":
            hide_view("Already_exist");
            hide_view("presence_status");
            sendAnalyticsUsage("chrome_sign_in");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("open_add_call_transfer");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            extensionIconSettings(
              { color: [255, 0, 0, 230] },
              "?",
              "Please sign in to chrome."
            );
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("enterprise_login_screen");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("call_transfer");
            hide_view("new_write_template");
            show_view("purchase_number");
            hide_view("area_code");
            append_list("pur_num_list", avl_pur_twilio_numbers);
            // hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "unregistered":
            if (extension == "ecaljehngdobkbnbijajllkbgfnadoji") {
              state = "enterprise_login_screen";
              update_ui(state);
              break;
            } else if (localStorage["extension_type"] == "sub_acc_user") {
              console.log("subaccount");
              if (
                localStorage["twilio_number"] != undefined &&
                localStorage["twilio_number"] != ""
              ) {
                console.log("subaccount---------enter_client");
                update_ui("enter_client");
                break;
              } else {
                console.log(
                  "subaccount---------area_code",
                  localStorage["app_sid"] != undefined &&
                    localStorage["app_sid"] != "",
                  localStorage["twilio_number"] != undefined &&
                    localStorage["twilio_number"] != ""
                );
                update_ui("area_code");
                break;
              }
            }
            if (!(localStorage["usr_email"] != undefined)) {
              console.log("usr_email");
              state = "chrome_sign_in";
              update_ui("chrome_sign_in");
              break;
            } else {
              hide_view("Already_exist");
              hide_view("presence_status");
              hide_view("register_page");
              hide_view("enterprise_account");
              hide_view("get_help");
              hide_view("voicemail_settings");
              hide_view("reset_confirmation");
              hide_view("auto_dialer_list");
              hide_view("voicemail");
              hide_view("templates");
              hide_view("inbox");
              hide_view("microphone_permission");
              hide_view("open_add_call_transfer");
              hide_view("expired_license");
              hide_view("google_sign_in");
              hide_view("loading_label");
              hide_view("status");
              hide_view("dial_num");
              show_view("login_screen");
              hide_view("call_screen");
              hide_view("select_number");
              hide_view("settings_screen");
              hide_view("ask_url");
              hide_view("ask_general");
              hide_view("ask_voicemail");
              hide_view("phone");
              hide_view("call_log");
              hide_view("show_msg");
              hide_view("enterprise_login_screen");
              hide_view("bottom_buttons");
              hide_view("voice_mail_record");
              hide_view("voice_mail_record_screen");
              hide_view("new_write_template");
              hide_view("call_transfer");
              hide_view("area_code");
            }
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "select_number":
            hide_view("Already_exist");
            hide_view("presence_status");
            hide_view("register_page");
            hide_view("select_client");
            hide_view("enterprise_account");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("enterprise_login_screen");
            hide_view("call_screen");
            show_view("select_number");
            if (insufficient) {
              show_view("btn_select_num_reset");
            } else {
              hide_view("btn_select_num_reset");
            }
            append_list("number_list", avl_num_list);
            chrome.storage.local.set({ change_inbound_number: "true" });
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("call_transfer");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "incoming":
            hide_view("Already_exist");
            hide_view("open_add_call_transfer");
            hide_view("enterprise_status");
            hide_view("presence_status");
            hide_view("add_auto_dialer");
            hide_view("enterprise_login_screen");
            sendAnalyticsUsage("Incoming_call");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("spam_numbers_list");
            hide_view("dial_num");
            hide_view("login_screen");
            show_view("call_screen");
            show_view("suspected_spam");
            show_view("btn_answer");
            if (localStorage["show_caller_id"] == "true") {
              show_view("caller_id_incoming");
              if (twilio_number != "")
                update_span(
                  "caller_id_incoming",
                  "Twilio number:" + twilio_number
                );
              else hide_view("caller_id_incoming");
            }
            update_log("incoming_alert", incoming_number);
            var number = modify_number(incoming_number);
            if (localStorage[number] != undefined) {
              update_log("incoming_name", localStorage[number]);
            } else {
              update_log("incoming_name", incoming_name);
            }
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("call_transfer");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
            //   message: "isMuted",
            // });
            chrome.runtime.sendMessage({
              message: "isMuted",
            });
            show_view("call_mute");
            hide_view("call_unmute");
            update_log("trans_nums", var_warm_list);
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "ready":
            var_warm_list = "";
            update_log("trans_nums", var_warm_list);
            hide_view("Already_exist");
            if (localStorage.extension_type == "sub_acc_user") {
              var min_left = get_min_left(localStorage.usr_email);
              show_view("more_license");
            } else {
              hide_view("more_license");
            }
            if (localStorage["presence_status"] == "true") {
              show_view("enterprise_status");
            } else hide_view("enterprise_status");
            hide_view("presence_status");
            hide_view("enterprise_account");
            hide_view("open_add_call_transfer");
            hide_view("select_client");
            hide_view("new_voicedrop");
            hide_view("voicemail");
            hide_view("call_unmute");
            hide_view("call_mute");
            hide_view("enterprise_login_screen");
            update_focus("phone_number");
            current_page = "ready";
            help_state = "general_setting";
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("call_transfer");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            show_view("dial_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            show_view("phone");
            show_view("client_name_field");
            hide_view("call_log");
            update_value("phone_number", "");
            show_view("phone_number");
            show_view("phone_number_div");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_play_record");
            hide_view("trans_calls");
            show_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("ready");
            hide_view("dial_num");
            show_view("username");
            show_view("show_input_phn");
            hide_view("show_msg");
            show_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            update_log("username", "User Name: " + localStorage.identity);
            if (
              localStorage["voice_mail_records"] === null ||
              localStorage["voice_mail_records"] == "{}"
            )
              show_view("no_vd");
            else hide_view("no_vd");
            hide_view("new_write_template");
            if (localStorage["cid"] == "true") {
              show_view("direct_cid");
              contact = localStorage["twilio_number"].substring(
                localStorage["twilio_number"].length - 4
              );
              console.log("cid true", contact);
              update_span("direct_cid", "CID:<br>" + contact);
            } else hide_view("direct_cid");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "call_log":
            shutdown_map();
            hide_view("presence_status");
            hide_view("enterprise_account");
            hide_view("enterprise_login_screen");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            show_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("call_log");
            hide_view("dial_num");
            hide_view("show_msg");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "templates":
            hide_view("presence_status");
            sendAnalyticsUsage("templates_page");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("client_name_field");
            show_view("templates");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("enterprise_login_screen");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            // update_bottom_buttons("inbox");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "presence_status":
            update_bottom_buttons("ready");
            hide_view("spam_numbers_list");
            hide_view("open_add_call_transfer");
            show_view("presence_status");
            hide_view("enterprise_login_screen");
            sendAnalyticsUsage("enterprise_presence_status");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("client_name_field");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("new_write_template");
            hide_view("add_auto_dialer");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "auto_dialer_list":
            hide_view("presence_status");
            hide_view("spam_numbers_list");
            hide_view("enterprise_login_screen");
            sendAnalyticsUsage("auto_dialer");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            show_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("client_name_field");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            hide_view("bottom_buttons");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("new_write_template");
            hide_view("add_auto_dialer");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "add_dialer_list":
            console.log("add_dialer_list");
            hide_view("presence_status");
            show_view("add_auto_dialer");
            hide_view("phone");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("client_name_field");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("enterprise_login_screen");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            hide_view("bottom_buttons");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "inbox":
            shutdown_map();
            hide_view("spam_numbers_list");
            hide_view("open_add_call_transfer");
            hide_view("presence_status");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            show_view("inbox");
            hide_view("microphone_permission");
            hide_view("enterprise_login_screen");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("inbox");
            hide_view("dial_num");
            hide_view("show_msg");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "create_msg":
            hide_view("presence_status");
            sendAnalyticsUsage("Create_new_message");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            show_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("enterprise_login_screen");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("inbox");
            hide_view("dial_num");
            hide_view("show_msg");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "voicemail":
            shutdown_map();
            hide_view("spam_numbers_list");
            hide_view("presence_status");
            hide_view("get_help");
            hide_view("open_add_call_transfer");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            get_voicemails();
            hide_view("auto_dialer_list");
            show_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("enterprise_login_screen");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("voicemail");
            hide_view("dial_num");
            hide_view("show_msg");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "ask_url":
            hide_view("presence_status");
            hide_view("enterprise_account");
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("client_name_field");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("enterprise_login_screen");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            show_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "ask_general":
            hide_view("enterprise_account");
            hide_view("spam_numbers_list");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("enterprise_login_screen");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("client_name_field");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            show_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "reset_confirmation":
            hide_view("get_help");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("client_name_field");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("enterprise_login_screen");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            hide_view("new_write_template");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            show_view("reset_confirmation");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "ask_voicemail":
            hide_view("presence_status");
            hide_view("spam_numbers_list");
            hide_view("open_add_call_transfer");
            hide_view("get_help");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("client_name_field");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("enterprise_login_screen");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            show_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("show_msg");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("bottom_buttons");
            hide_view("new_write_template");
            hide_view("call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "open_general_settings":
            shutdown_map();
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("open_add_call_transfer");
            hide_view("spam_numbers_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_general_settings");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "advanced_settings":
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("spam_numbers_list");
            back_from_cid = "advanced_settings";
            if (
              localStorage["enable_msg"] == "false" ||
              localStorage["verified_number"] == "true"
            ) {
              hide_view("alert_incoming_sms");
              localStorage["alert_sms"] == "false";
            } else {
              show_view("alert_incoming_sms");
            }
            if (
              localStorage["enable_vm"] == "false" ||
              localStorage["verified_number"] == "true"
            ) {
              hide_view("alert_incoming_vm");
              localStorage["alert_vm"] == "false";
            } else {
              show_view("alert_incoming_vm");
            }
            update_bottom_settings_buttons("open_advanced_settings");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "change_number":
            state = "change_number";
            // if(localStorage["activate_code"] == "OfO7j"){
            //   notify_user("log_div","log","Not allowed, Please get activation code");
            // }else{
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_change_number");
            // }
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "call_transfer":
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            if (connection != undefined && connection._status == "open") {
              if (localStorage["Customer_status"] == "Activation_code") {
                show_view("add_trans_agent");
              }
              show_view("trans_icons");
            } else {
              hide_view("trans_icons");
              hide_view("add_trans_agent");
            }
            update_bottom_settings_buttons("open_call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "open_add_call_transfer":
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_add_call_transfer");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "keyboard_shortcuts":
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_keyboard_shortcuts");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "open_crm_settings":
            hide_view("get_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_crm_settings");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "open_voicemail_settings":
            hide_view("get_help");
            show_view("voicemail_settings");
            update_bottom_settings_buttons("open_voicemail_settings");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "add_new_voicedrop":
            // update_bottom_settings_buttons("open_voicemail_settings");
            update_log("record_call_label", "");
            hide_view("phone");
            hide_view("bottom_buttons");
            hide_view("get_help");
            show_view("new_voicedrop");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            hide_view("voicemail_settings");
            break;
          case "voice_mail_recording":
            // update_bottom_settings_buttons("open_voicemail_settings");
            hide_view("phone");
            hide_view("bottom_buttons");
            hide_view("spam_numbers_list");
            hide_view("get_help");
            show_view("new_voicedrop");
            voicedrop_button();
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            hide_view("voicemail_settings");
            break;
          case "settings":
            hide_view("get_help");
            hide_view("spam_numbers_list");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            update_bottom_settings_buttons("open_general_settings");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "get_help":
            update_bottom_settings_buttons("help_Settings");
            console.log("help_settings");
            show_view("help_settings");
            hide_view("crm_help");
            hide_view("extension_help");
            hide_view("help_video");
            hide_view("twilio_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("feedback");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "crm_help":
            update_bottom_settings_buttons("help_Settings");
            hide_view("help_settings");
            show_view("crm_help");
            hide_view("extension_help");
            hide_view("help_video");
            hide_view("twilio_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("feedback");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "extension_help":
            update_bottom_settings_buttons("help_Settings");
            hide_view("help_settings");
            hide_view("crm_help");
            show_view("extension_help");
            hide_view("help_video");
            hide_view("twilio_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("feedback");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "twilio_help":
            update_bottom_settings_buttons("help_Settings");
            hide_view("help_settings");
            hide_view("crm_help");
            hide_view("extension_help");
            hide_view("help_video");
            show_view("twilio_help");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("feedback");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "help_video":
            update_bottom_settings_buttons("help_Settings");
            hide_view("help_settings");
            hide_view("crm_help");
            hide_view("extension_help");
            hide_view("twilio_help");
            show_view("help_video");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("feedback");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "open_feedback":
            update_bottom_settings_buttons("help_Settings");
            hide_view("help_settings");
            hide_view("crm_help");
            hide_view("help_settings");
            hide_view("help_settings");
            hide_view("open_add_call_transfer");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            show_view("feedback");
            if (
              !(localStorage["usr_email"] != undefined) ||
              localStorage["usr_email"] == ""
            ) {
              show_view("enter_email");
            } else {
              hide_view("enter_email");
            }
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
          case "dialing":
            hide_view("enterprise_status");
            // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
            //   message: "isMuted",
            // });
            chrome.runtime.sendMessage({
              message: "isMuted",
            });
            show_view("call_mute");
            hide_view("call_unmute");
            hide_view("spam_numbers_list");
            hide_view("presence_status");
            update_value("phone_number", "");
            hide_view("direct_cid");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("open_add_call_transfer");
            hide_view("phone_number_div");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            show_view("client_name_field");
            hide_view("enterprise_login_screen");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("status");
            show_view("dial_num");
            hide_view("username");
            hide_view("show_input_phn");
            hide_view("no_vd");
            hide_view("call_transfer");
            if (
              localStorage.outgoing_number != "" &&
              localStorage.outgoing_number != undefined
            ) {
              if (incoming_name != "") {
                update_log("num", incoming_name);
              } else {
                var number = modify_number(outgoing_number);
                if (
                  localStorage[number] != undefined &&
                  outgoing_number.indexOf("*") < -1
                ) {
                  console.log(number, outgoing_number);
                  update_log("num", localStorage[number]);
                } else {
                  update_log("num", localStorage.outgoing_number);
                }
              }
            }

            if (
              localStorage.incoming_number != "" &&
              localStorage.incoming_number != undefined
            ) {
              if (incoming_name != "") {
                update_log("num", incoming_name);
              } else {
                var number = modify_number(incoming_number);
                if (localStorage[number] != undefined) {
                  update_log("num", localStorage[number]);
                } else {
                  update_log("num", localStorage.incoming_number);
                }
              }
              if (localStorage["show_caller_id"] == "true") {
                show_view("username");
                if (twilio_number != "")
                  update_span("username", "Twilio number:" + twilio_number);
                else hide_view("username");
              }
            }
            if (
              localStorage["voice_mail_records"] != undefined &&
              outgoing_number != "" &&
              incoming_number == ""
            ) {
              console.log("show_view btn_play_record");
              show_view("btn_play_record");

              if (localStorage[outgoing_number] != undefined) {
                if (localStorage[outgoing_number].indexOf("http") > -1) {
                  console.log("hide_view btn_play_record");
                  hide_view("btn_play_record");
                }
              }
            } else {
              console.log("hide_view btn_play_record");
              hide_view("btn_play_record");
            }
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            show_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_make_call");
            show_view("btn_cut_call");
            show_view("dial_list");
            hide_view("show_msg");
            hide_view("bottom_buttons");
            show_view("trans_calls");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            update_log("trans_nums", var_warm_list);
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;

          case "show_msg":
            hide_view("presence_status");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("spam_numbers_list");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("call_transfer");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("enterprise_login_screen");
            hide_view("open_add_call_transfer");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            update_bottom_buttons("inbox");
            show_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;

          case "new_template":
            sendAnalyticsUsage("new_template");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("microphone_permission");
            hide_view("call_transfer");
            hide_view("expired_license");
            hide_view("google_sign_in");
            hide_view("loading_label");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("enterprise_login_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("back_space");
            hide_view("btn_cut_call");
            hide_view("btn_make_call");
            show_view("bottom_buttons");
            // update_bottom_buttons("inbox");
            hide_view("show_msg");
            hide_view("inbox");
            hide_view("index_top");
            hide_view("dial_num");
            hide_view("status");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            show_view("new_write_template");
            hide_view("area_code");
            hide_view("enter_client");
            break;
          default:
            hide_view("presence_status");
            hide_view("spam_numbers_list");
            hide_view("voicemail_settings");
            hide_view("reset_confirmation");
            hide_view("enterprise_login_screen");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("call_transfer");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("expired_license");
            hide_view("google_sign_in");
            show_view("loading_label");
            hide_view("status");
            hide_view("show_msg");
            hide_view("dial_num");
            hide_view("voice_mail_record_screen");
            hide_view("voice_mail_record");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("open_add_call_transfer");
            hide_view("new_write_template");
            hide_view("area_code");
            hide_view("purchase_number");
            hide_view("enter_client");
            break;
        }
      } else {
        if (
          !(
            localStorage.already_exist != "true" &&
            localStorage.already_exist != true
          )
        ) {
          state = "Already_exist";
          update_ui(state);
        } else {
          if (extension == "ecaljehngdobkbnbijajllkbgfnadoji") {
            state = "enterprise_login_screen";
            update_ui(state);
          } else {
            hide_view("enterprise_account");
            hide_view("get_help");
            hide_view("presence_status");
            hide_view("reset_confirmation");
            hide_view("auto_dialer_list");
            hide_view("voicemail");
            hide_view("templates");
            hide_view("write_msg");
            hide_view("inbox");
            hide_view("microphone_permission");
            hide_view("enterprise_login_screen");
            show_view("expired_license");
            if (reniew_license == "go_reniew") {
              show_view("go_reniew");
              hide_view("check_reniew");
            } else {
              show_view("check_reniew");
              hide_view("go_reniew");
            }
            hide_view("google_sign_in");
            hide_view("call_transfer");
            hide_view("loading_label");
            hide_view("status");
            hide_view("dial_num");
            hide_view("login_screen");
            hide_view("call_screen");
            hide_view("select_number");
            hide_view("settings_screen");
            hide_view("ask_url");
            hide_view("ask_general");
            hide_view("ask_voicemail");
            hide_view("phone");
            hide_view("call_log");
            hide_view("bottom_buttons");
            hide_view("open_add_call_transfer");
            hide_view("show_msg");
            hide_view("voice_mail_record");
            hide_view("voice_mail_record_screen");
            console.log("state", state);
          }
        }
      }
    }
  });
}

/***************************************************************  Update UI for setting page only ************************************************************/

function update_bottom_settings_buttons(settings) {
  chrome.storage.local.get(
    ["show_settings", "voice_mail_records"],
    function (localStorage) {
      if (
        localStorage["show_settings"] != "YES" ||
        (settings != "open_general_settings" &&
          settings != "open_advanced_settings")
      ) {
        hide_view("select_client");
        hide_view("Already_exist");
        hide_view("presence_status");
        hide_view("reset_confirmation");
        hide_view("auto_dialer_list");
        hide_view("voicemail");
        hide_view("templates");
        hide_view("write_msg");
        hide_view("inbox");
        hide_view("microphone_permission");
        hide_view("expired_license");
        hide_view("google_sign_in");
        hide_view("loading_label");
        hide_view("status");
        hide_view("dial_num");
        hide_view("login_screen");
        hide_view("enterprise_login_screen");
        hide_view("call_screen");
        hide_view("select_number");
        show_view("settings_screen");
        hide_view("ask_url");
        hide_view("ask_general");
        hide_view("ask_voicemail");
        hide_view("phone");
        hide_view("call_log");
        hide_view("show_msg");
        hide_view("voice_mail_record_screen");
        hide_view("voice_mail_record");
        hide_view("new_write_template");
        update_bottom_buttons("settings");
        // console.log("settings",settings);
        switch (settings) {
          case "open_general_settings":
            state = "settings";
            hide_view("key_number");
            hide_view("crm_settings");
            hide_view("voicemail_settings");
            show_view("general_settings");
            hide_view("advanced_settings");
            hide_view("call_transfer");
            show_view("bottom_buttons");
            hide_view("open_add_call_transfer");
            update_general_settings();
            hide_view("custom_settings");
            hide_view("change_number");
            break;
          case "custom_general_settings":
            state = "settings";
            hide_view("key_number");
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("voicemail_settings");
            show_view("custom_settings");
            hide_view("general_settings");
            hide_view("advanced_settings");
            hide_view("call_transfer");
            show_view("bottom_buttons");
            update_custom_settings();
            hide_view("open_add_call_transfer");
            hide_view("change_number");
            break;
          case "open_crm_settings":
            hide_view("custom_settings");
            show_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            hide_view("advanced_settings");
            hide_view("change_number");
            hide_view("call_transfer");
            hide_view("key_number");
            show_view("bottom_buttons");
            hide_view("open_add_call_transfer");
            update_crm_settings();
            break;
          case "open_voicemail_settings":
            state = "settings";
            sendAnalyticsUsage("Voicedrop_settings");
            hide_view("custom_settings");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("call_transfer");
            hide_view("advanced_settings");
            hide_view("change_number");
            // show_view("voicemail_settings")
            hide_view("key_number");
            show_view("bottom_buttons");
            // if (localStorage["voice_mail_records"] != undefined) {
              hide_view("open_add_call_transfer");
              show_voicedrops();
            // }
            break;
          case "help_Settings":
            sendAnalyticsUsage("help_Settings");
            hide_view("custom_settings");
            show_view("get_help");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            hide_view("call_transfer");
            hide_view("advanced_settings");
            hide_view("key_number");
            hide_view("change_number");
            if (help_state != "general_setting") {
              hide_view("open_add_call_transfer");
              hide_view("bottom_buttons");
            }
            break;
          case "open_advanced_settings":
            hide_view("call_transfer");
            hide_view("spam_numbers_list");
            state = "advanced_settings";
            sendAnalyticsUsage("advanced_settings");
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            show_view("advanced_settings");
            hide_view("change_number");
            hide_view("key_number");
            show_view("bottom_buttons");
            hide_view("open_add_call_transfer");
            update_advanced_settings();
            hide_view("custom_settings");
            break;
          case "open_change_number":
            sendAnalyticsUsage("change_number");
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("call_transfer");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            hide_view("advanced_settings");
            show_view("change_number");
            hide_view("key_number");
            show_view("bottom_buttons");
            hide_view("custom_settings");
            hide_view("open_add_call_transfer");
            update_number_settings();
            break;
          case "open_keyboard_shortcuts":
            sendAnalyticsUsage("keyboard_shortcuts");
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            hide_view("call_transfer");
            hide_view("advanced_settings");
            hide_view("change_number");
            show_view("key_number");
            hide_view("custom_settings");
            hide_view("open_add_call_transfer");
            show_view("bottom_buttons");
            break;
          case "open_call_transfer":
            // console.log("call_transfer");
            // sendAnalyticsUsage("call_transfer");
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            show_view("call_transfer");
            hide_view("advanced_settings");
            hide_view("change_number");
            hide_view("key_number");
            hide_view("custom_settings");
            hide_view("open_add_call_transfer");
            break;
          case "open_add_call_transfer":
            hide_view("get_help");
            hide_view("crm_settings");
            hide_view("general_settings");
            hide_view("voicemail_settings");
            hide_view("call_transfer");
            hide_view("advanced_settings");
            hide_view("change_number");
            hide_view("key_number");
            hide_view("custom_settings");
            show_view("open_add_call_transfer");
            break;
          default:
            break;
        }
      } else {
        console.log("custom_general_settings");
        update_bottom_settings_buttons("custom_general_settings");
        update_bottom_buttons("settings");
      }
    }
  );
}
function direct_cid() {
  back_from_cid = "from_ready";
  update_ui("change_number");
}

/***************************************************************  Functions for settings checkbox ************************************************************/
function Enable_message(checked) {
  if (checked == "checked") {
    chrome.storage.local.set({ enable_msg: "true" });
    show_view("enable_msg_btn");
  } else {
  }
}

function record_vm(checked){
  if(checked=="checked"){
    if(localStorage["recorded_vm"]==null || localStorage["recorded_vm"]==undefined){
      hide_view("play_record_audio_vm");
    }
    set_voice_url(localStorage["twilio_number"], "settings");
  }
  else{
    set_voice_url(localStorage["twilio_number"], "settings");
    hide_view("play_record_audio_vm");
  }
}

function record_vm_custom(checked){
  if(checked=="checked"){
    if(localStorage["recorded_vm"]==null || localStorage["recorded_vm"]==undefined){
      hide_view("play_record_audio_vm_custom");
    }
    set_voice_url(localStorage["twilio_number"], "custom_general_settings");
  }
  else{
    set_voice_url(localStorage["twilio_number"], "custom_general_settings");
    hide_view("play_record_audio_vm_custom");
  }
}


function Enable_vm(checked, update_or_set) {
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    if (checked == "checked") {
      chrome.storage.local.set({ enable_vm: "true" });
      show_view("enable_vm_btn");
      show_view("enable_vm");
      hide_view("disable_vm");
      if (update_or_set == "update") {
        set_voice_url(localStorage["twilio_number"], "settings");
      }
      chrome.storage.local.set({ call_forward: "false" });
    } else {
      chrome.storage.local.set({ enable_vm: "false" });
      hide_view("enable_vm_btn");
      show_view("disable_vm");
      hide_view("enable_vm");
      chrome.storage.local.remove(["vm_greeting"]);
      chrome.storage.local.remove(["recorded_vm"]);
      if (update_or_set == "update") {
        set_voice_url(localStorage["twilio_number"], "settings");
      }
    }
  });
}

function Enable_callforward(checked) {
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    if (checked == "checked") {
      chrome.storage.local.set({ call_forward: "true" });
      sendAnalyticsUsage("Enable_call_forwarding");
      notify_user("log_div_green", "log_green", "Call Forwarding is Enabled");
      show_view("enable_custom_callforward");
      hide_view("disable_custom_callforward");
      set_voice_url(localStorage["twilio_number"], "settings");
    } else {
      chrome.storage.local.set({ call_forward: "false" });
      notify_user("log_div_green", "log_green", "Call Forwarding is Disabled");
      show_view("disable_custom_callforward");
      hide_view("enable_custom_callforward");
      set_voice_url(localStorage["twilio_number"], "settings");
    }
  });
}

function click_event(value) {
  if (value == "click_to_call") {
    chrome.storage.local.set({
      click_to_call: "true",
      click_to_sms: "false",
      ask_user: "false",
    });
  } else if (value == "click_to_sms") {
    chrome.storage.local.set({
      click_to_call: "false",
      click_to_sms: "true",
      ask_user: "false",
    });
  } else if (value == "ask_user") {
    chrome.storage.local.set({
      click_to_call: "false",
      click_to_sms: "false",
      ask_user: "true",
    });
  }
}

function update_advanced_settings() {
  chrome.storage.local.get(["alert_sms", "alert_vm"], function (localStorage) {
    update_crm_connection("crm_id", "caller_id");
    if (
      !(localStorage["alert_sms"] != undefined) ||
      localStorage["alert_sms"] == "false"
    ) {
      hide_view("alert_sms_enable");
      show_view("alert_sms_disable");
    } else {
      hide_view("alert_sms_disable");
      show_view("alert_sms_enable");
    }
    if (
      !(localStorage["alert_vm"] != undefined) ||
      localStorage["alert_vm"] == "false"
    ) {
      hide_view("alert_vm_enable");
      show_view("alert_vm_disable");
    } else {
      hide_view("alert_vm_disable");
      show_view("alert_vm_enable");
    }
  });
}

function update_crm_connection(crm_id, caller_id) {
  chrome.storage.local.get(
    ["crm_type", "twilio_number"],
    function (localStorage) {
      console.log("crm type----------", localStorage["crm_type"]);
      if (localStorage["crm_type"] == "5")
        update_span(crm_id, "CRM Connection: ZOHO");
      else if (localStorage["crm_type"] == "1")
        update_span(crm_id, "CRM Connection: Insightly");
      else if (localStorage["crm_type"] == "2")
        update_span(crm_id, "CRM Connection: Agile CRM");
      else if (localStorage["crm_type"] == "3")
        update_span(crm_id, "CRM Connection: Hubspot");
      else if (localStorage["crm_type"] == "nil")
        update_span(crm_id, "CRM Connection: Manual script");
      else if (localStorage["crm_type"] == "6")
        update_span(crm_id, "CRM Connection: Dynamic 365");
      else if (localStorage["crm_type"] == "7")
        update_span(crm_id, "CRM Connection: Sugar CRM");
      else if (localStorage["crm_type"] == "8")
        update_span(crm_id, "CRM Connection: Freshsales");
      else if (localStorage["crm_type"] == "9")
        update_span(crm_id, "CRM Connection: Podio");
      else if (localStorage["crm_type"] == "10")
        update_span(crm_id, "CRM Connection: Zendesk");
      else if (localStorage["crm_type"] == "11")
        update_span(crm_id, "CRM Connection: Followupboss");
      else if (localStorage["crm_type"] == "12")
        update_span(crm_id, "CRM Connection: Pipedrive");
      else if (localStorage["crm_type"] == "13")
        update_span(crm_id, "CRM Connection: Monday");
      else if (localStorage["crm_type"] == "4")
        update_span(crm_id, "CRM Connection: Salesforce");
      else update_span(crm_id, "CRM Connection: No CRM");
      update_span(
        caller_id,
        "Outbound CallerID:" + localStorage["twilio_number"]
      );
    }
  );
}

/***************************************************************  Set Outbound Caller id ************************************************************/
function update_number_settings() {
  chrome.storage.local.get(
    [
      "cid",
      "twilio_number",
      "verified_number",
      "change_inbound_number",
      "sid",
      "authtoken",
    ],
    function (localStorage) {
      if (localStorage["cid"] == "true") {
        show_view("cid_enable");
        hide_view("cid_disable");
      } else {
        show_view("cid_disable");
        hide_view("cid_enable");
      }
      if (localStorage["verified_number"] == "false") {
        if (localStorage["change_inbound_number"] == "true") {
          show_view("cid_inbound_enable");
          hide_view("cid_inbound_disable");
        } else {
          show_view("cid_inbound_disable");
          hide_view("cid_inbound_enable");
        }
      } else {
        show_view("cid_inbound_disable");
        hide_view("cid_inbound_enable");
      }
      avl_num_list = "";
      update_span(
        "select_numbers",
        localStorage["twilio_number"] +
          '<img src="img/drop_down.png" class=drop_down>'
      );
      fetch(get_numbers, {
        body: JSON.stringify({
          sid: localStorage["sid"],
          token: localStorage["authtoken"],
          app_sid: app_sid,
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          //changes
          if (result.error != "error") {
            avl_twilio_numbers = [];
            clear_register_variables();
            avl_numbers = result.avl_numbers;
            for (key in avl_numbers) {
              if (avl_numbers.hasOwnProperty(key)) {
                if (avl_numbers[key]["verified"] == true) {
                  avl_twilio_numbers.push(
                    avl_numbers[key]["number"] + "_verified"
                  );
                  avl_num_list +=
                    "<div id='" +
                    avl_numbers[key]["number"] +
                    "_verified' class='user_phone_numbers'>" +
                    avl_numbers[key]["number"] +
                    " (Outbound only)</div>";
                } else {
                  avl_twilio_numbers.push(avl_numbers[key]["number"]);
                  avl_num_list +=
                    "<div id='" +
                    avl_numbers[key]["number"] +
                    "' class='user_phone_numbers'>" +
                    avl_numbers[key]["number"] +
                    "</div>";
                }
              }
            }
            if (avl_num_list == "") {
              avl_num_list += "<div id=''>No number found</div>";
              insufficient = true;
            }
          }
          update_span("number_lists", "");
          append_list("number_lists", avl_num_list);
        });
    }
  );
}

/***************************************************************  Set CRM settings ************************************************************/
function update_crm_settings() {
  chrome.storage.local.get(function (localStorage) {
    if (localStorage.show_add_notes_to_crm_settings !== "false") {
      if (
        !(localStorage["crm_write_notes"] != undefined) ||
        localStorage["crm_write_notes"] == "false"
      ) {
        hide_view("crm_write_notes_enable");
        show_view("crm_write_notes_disable");
      } else {
        hide_view("crm_write_notes_disable");
        show_view("crm_write_notes_enable");
      }
    } else {
      hide_view("crm_write_notes_disable");
      hide_view("crm_write_notes_enable");
    }
    update_value("crm_dropbtn", localStorage["crm_type"]);
    switch (localStorage["crm_type"]) {
      case "nil":
        // hide_view("crm_write_notes_enable");
        // hide_view("crm_write_notes_disable");
        crm_show_hide("manual_script");
        if (localStorage["callback_url"] != undefined)
          update_value("callback_url", localStorage["callback_url"]);
        if (localStorage["domain_url"] != undefined)
          update_value("domain_url", localStorage["domain_url"]);
        console.log("domain_url", localStorage["domain_url"]);
        update_span(
          "crm_dropbtn",
          "Choose manual script" +
            '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "3":
        crm_show_hide("crm_3");
        if (localStorage["hubspot_portal_id"] != undefined)
          update_value("api_key_3", localStorage["hubspot_portal_id"]);
        update_span(
          "crm_dropbtn",
          "Hubspot" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "2":
        crm_show_hide("crm_2");
        if (localStorage["api_key_2"] != undefined) {
          var api = atob(localStorage["api_key_2"]);
          var usr = api.substr(0, api.indexOf(":"));
          var key = api.substr(api.indexOf(":") + 1);
          update_value("api_key_2_usr", usr);
          update_value("api_key_2_key", key);
        }
        if (localStorage["agile_domain"] != undefined)
          update_value("agile_domain", localStorage["agile_domain"]);
        update_span(
          "crm_dropbtn",
          "AgileCRM" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "1":
        crm_show_hide("crm_1");
        if (localStorage["api_key_1"] != undefined)
          update_value("api_key_1", atob(localStorage["api_key_1"]));
        update_span(
          "crm_dropbtn",
          "Insightly" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "4":
        crm_show_hide("crm_4");
        if (localStorage["salesforce_owner_id"] != undefined)
          update_value(
            "salesforce_owner_id",
            localStorage["salesforce_owner_id"]
          );
        update_span(
          "crm_dropbtn",
          "Salesforce" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "5":
        crm_show_hide("crm_5");
        if (localStorage["zoho_portal_name"] != undefined) {
          update_value("zoho_portal_name", localStorage["zoho_portal_name"]);
          update_value("zoho_org_id", localStorage["zoho_org_id"]);
        } else {
          update_value("zoho_portal_name", "");
          update_value("zoho_org_id", "");
        }
        update_span(
          "crm_dropbtn",
          "Zoho" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "6":
        crm_show_hide("crm_6");
        if (localStorage["domain_url"] != undefined) {
          update_value("dynamic_domain_name", localStorage["domain_url"]);
          update_value("dynamic_app_id", localStorage["dynamic_app_id"]);
        } else {
          update_value("dynamic_domain_name", "");
          update_value("dynamic_app_id", "");
        }
        update_span(
          "crm_dropbtn",
          "Dynamic 365 CRM online" +
            '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "7":
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        crm_show_hide("crm_7");
        if (localStorage["domain_url"] != undefined) {
          update_value("sugar_domain_name", localStorage["domain_url"]);
          update_value("sugar_uname", localStorage["sugar_uname"]);
          update_value("sugar_psw", localStorage["sugar_psw"]);
        } else {
          update_value("sugar_domain_name", "");
          update_value("sugar_uname", "");
          update_value("sugar_psw", "");
        }
        update_span(
          "crm_dropbtn",
          "Sugar CRM" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "8":
        crm_show_hide("crm_8");
        if (localStorage["domain_url"] != undefined) {
          update_value("freshsales_domain_name", localStorage["domain_url"]);
          update_value("api_key_8", localStorage["api_key_8"]);
        } else {
          update_value("freshsales_domain_name", "");
          update_value("api_key_8", "");
        }
        update_span(
          "crm_dropbtn",
          "Freshsales" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "9":
        crm_show_hide("crm_9");
        if (localStorage["podio_app_id"] != undefined) {
          update_value("podio_app_id", localStorage["podio_app_id"]);
        } else {
          update_value("podio_app_id", "");
        }
        update_span(
          "crm_dropbtn",
          "Podio" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "10":
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        crm_show_hide("crm_10");
        if (
          localStorage["zendesk_email_add"] != undefined &&
          localStorage["zendesk_password"] != undefined
        ) {
          update_value("zendesk_name", localStorage["domain_url"]);
          update_value("zendesk_email", localStorage["zendesk_email_add"]);
          update_value("zendesk_password", localStorage["zendesk_password"]);
        } else {
          update_value("zendesk_name", "");
          update_value("zendesk_email", "");
          update_value("zendesk_password", "");
        }
        update_span(
          "crm_dropbtn",
          "Zendesk" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "11":
        crm_show_hide("crm_11");
        if (
          localStorage["domain_url"] != undefined &&
          localStorage["api_key_11"] != undefined
        ) {
          update_value("followupboss_domain_name", localStorage["domain_url"]);
          update_value("api_key_11", localStorage["api_key_11"]);
        } else {
          update_value("followupboss_domain_name", "");
          update_value("api_key_11", "");
        }
        update_span(
          "crm_dropbtn",
          "Followupboss" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "12":
        crm_show_hide("crm_12");
        if (
          localStorage["domain_url"] &&
          localStorage["api_key_12"] != undefined
        ) {
          update_value("pipedrive_domain_name", localStorage["domain_url"]);
          update_value("api_key_12", localStorage["api_key_12"]);
        } else {
          update_value("pipedrive_domain_name", "");
          update_value("api_key_12", "");
        }
        update_span(
          "crm_dropbtn",
          "Pipedrive CRM" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      case "13":
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        crm_show_hide("crm_13");
        if (
          localStorage["domain_url"] != undefined &&
          localStorage["api_key_13"] != undefined
        ) {
          update_value("monday_domain_name", localStorage["domain_url"]);
          update_value("api_key_13", localStorage["api_key_13"]);
        } else {
          update_value("monday_domain_name", "");
          update_value("api_key_13", "");
        }
        update_span(
          "crm_dropbtn",
          "Monday" + '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
      default:
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        localStorage["crm_type"] = "select";
        crm_show_hide("");
        update_span(
          "crm_dropbtn",
          "--- No CRM selected ---" +
            '<img src="img/drop_down.png" class=drop_down>'
        );
        break;
    }
    // update_value("crm_selection",localStorage["crm_type"]);
    /*if(localStorage["domain_url"])
            update_value("domain_url",localStorage["domain_url"]);*/
  });
}

/***************************************************************  Set General settings ************************************************************/
function update_general_settings() {
  chrome.storage.local.get(function (localStorage) {
    console.log("update_general_settings", localStorage);
    fetch(get_user_details, {
      body: JSON.stringify({
        code: localStorage["activate_code"],
        unique_id: localStorage["unique_id"],
        action: "get_sid_token",
        email: localStorage["usr_email"],
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log(result);
        var client_email = false;
        result[0].client_phonenumbers = JSON.parse(
          result[0].client_phonenumbers
        );
        for (var i = 0; i < result[0].client_phonenumbers.length; i++) {
          if (
            localStorage["usr_email"] ==
            result[0].client_phonenumbers[i]["email"]
          ) {
            client_email = true;
          }
        }
        if (client_email == false) {
          if (result[0].allow_authorised_users == "YES") {
            state = "activation_page";
            notify_user(
              "log_div",
              "log",
              "You do not have access from this email address."
            );
            update_ui(state);
          }
        }
      });
    if (localStorage["hit_on_ring"] == "true") {
      show_view("hit_on_ring_enable");
      hide_view("hit_on_ring_disable");
    } else {
      show_view("hit_on_ring_disable");
      hide_view("hit_on_ring_enable");
    }
    if (localStorage["show_caller_id"] == "true") {
      show_view("called_num_enable");
      hide_view("called_num_disable");
    } else {
      show_view("called_num_disable");
      hide_view("called_num_enable");
    }
    // if(localStorage["record_call"]=="true")
    // {
    //   show_view("record_call_enable");
    //   hide_view("record_call_disable");
    // }
    // else
    // {
    //     show_view("record_call_disable");
    //   hide_view("record_call_enable");
    // }
    if (localStorage["verified_number"] == "false") {
      if (localStorage["enable_msg"] == "false") {
        hide_view("enable_msg_btn");
        hide_view("enable_sms");
        localStorage["click_to_call"] = "true";
        localStorage["click_to_sms"] = "false";
        localStorage["ask_user"] = "false";
        show_view("disable_sms");
      } else {
        show_view("enable_msg_btn");
        show_view("enable_sms");
        hide_view("disable_sms");
        if (localStorage["click_to_call"] == "true")
          update_checkbox("click_to_call", true);
        else if (localStorage["click_to_sms"] == "true")
          update_checkbox("click_to_sms", true);
        else if (localStorage["ask_user"] == "true")
          update_checkbox("ask_user", true);
      }
    } else {
      hide_view("enable_msg_btn");
      hide_view("enable_sms");
      show_view("disable_sms");
    }
    if (localStorage["verified_number"] == "false") {
      if (localStorage["enable_vm"] == "false") {
        hide_view("enable_vm_btn");
        hide_view("enable_vm");
        show_view("disable_vm");
        if (localStorage["call_forward"] == "true") {
          let accountSid = localStorage["sid"];
          let authToken = localStorage["authtoken"];
          let number = localStorage["twilio_number"];

          const twilio_url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/IncomingPhoneNumbers.json?PhoneNumber=${number}`;
          fetch(twilio_url, {
            method: "GET",
            headers: {
              Authorization: "Basic " + btoa(`${accountSid}:${authToken}`),
            },
          })
            .then((response) => response.json())
            .then((data) => {
              console.log(data);
              let voiceUrl = data.incoming_phone_numbers[0].voice_url;
              let urlParams = new URLSearchParams(voiceUrl);
              let forwardNumber = urlParams.get("forward_number");
              if (
                forwardNumber != "null" &&
                forwardNumber != "undefined" &&
                forwardNumber != null &&
                forwardNumber != undefined
              ) {
                chrome.storage.local.set({ forward_number: forwardNumber });
              }
              console.log("Forward Number:", forwardNumber);
            })
            .catch((error) => {
              console.error("Error fetching Twilio number details:", error);
            });

          show_view("enable_callforward");
          hide_view("disable_callforward");
          if (
            localStorage["forward_number"] != "null" &&
            localStorage["forward_number"] != "undefined" &&
            localStorage["forward_number"] != null &&
            localStorage["forward_number"] != undefined
          ) {
            update_value(
              "forward_number",
              decodeURIComponent(localStorage["forward_number"])
            );
          }
        } else {
          hide_view("enable_callforward");
          show_view("disable_callforward");
        }
      } else {
        if(localStorage["recorded_audio_vm"]=="true"){
          hide_view("vm_greeting_text");
          show_view("recording_audio");
          show_view("recording_on");
          hide_view("greeting_on");
          console.log("recorded_vm", localStorage["recorded_vm"]);
          if(localStorage["recorded_vm"]!=undefined || localStorage["recorded_vm"]!=null)
          {
            change_audio_src(
              "recorded_voice_mail_audio_vm",
              "recorded_voice_mail_src_vm",
              localStorage["recorded_vm"]
            );
            show_view("play_record_audio_vm");
          }
        }
        else{
          show_view("enable_vm_btn");
          show_view("enable_vm");
          hide_view("disable_vm");

          if (
            localStorage["vm_greeting"] == "" ||
            localStorage["vm_greeting"] == null
          ) {
            var vm_greeting = "";
          } else {
            console.log("vm_greeting", localStorage["vm_greeting"]);
            var vm_greeting = localStorage["vm_greeting"];
            vm_greeting = decodeURIComponent(decodeURIComponent(vm_greeting));
            update_value("vm_greeting_text", vm_greeting);
          }
        }
      }
    } else {
      hide_view("enable_callforward");
      show_view("disable_callforward");
      hide_view("enable_vm_btn");
      hide_view("enable_vm");
      show_view("disable_vm");
    }
  });
}
function register_subaccount() {
  chrome.storage.local.get(function (localStorage) {
    if (
      localStorage["usr_email"] != undefined &&
      localStorage["usr_email"] != ""
    ) {
      fetch(check_subaccount, {
        body: JSON.stringify({
          email_address: localStorage["usr_email"],
          chrome_usr_id: localStorage["chrome_usr_id"],
          unique_id: localStorage["unique_id"],
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          if (result["app_sid"] == "not_exists") {
            fetch(reg_subaccount, {
              body: JSON.stringify({
                email_address: localStorage["usr_email"],
                chrome_usr_id: localStorage["chrome_usr_id"],
                unique_id: localStorage["unique_id"],
              }),
              method: "POST",
            })
              .then((respons) => respons.json())
              .then((result) => {
                console.log("result", result);
                localStorage["app_sid"] = result.app_sid;
                update_ui("purchase_number");
              });
          } else {
            localStorage["app_sid"] = result.app_sid;
            update_ui("ask_url");
          }
        });
    }
  });
}
function get_avail_numbers_list(area_code) {
  chrome.storage.local.get(function (localStorage) {
    fetch(reg_subaccount, {
      body: JSON.stringify({
        area_code: area_code,
        email_address: localStorage["usr_email"],
        chrome_usr_id: localStorage["chrome_usr_id"],
        unique_id: localStorage["unique_id"],
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log("result", result);
        if (result["status"] == "not_exists") {
          console.log("result", result);
          notify_user(
            "log_div",
            "log",
            "Phone numbers doesn't exist for this area code"
          );
        } else {
          localStorage["app_sid"] = result["app_sid"];
          for (key in result["available_numbers"]) {
            update_log(
              "select_pur_num",
              result["available_numbers"][0] +
                '<img src="img/drop_down.png" class=drop_down>'
            );
            if (result["available_numbers"].hasOwnProperty(key)) {
              avl_pur_twilio_numbers +=
                "<div id='" +
                result["available_numbers"][key] +
                "' class='purchase_phone_number'>" +
                result["available_numbers"][key] +
                "</div>";
              // avl_pur_twilio_numbers.push(result["available_numbers"][key]);
              append_list("pur_num_list", avl_pur_twilio_numbers);
              update_ui("purchase_number");
            }
          }
        }
      });
  });
}
/***************************************************************  Set Custom settings for enterprises only ************************************************************/
function update_custom_settings() {
  chrome.storage.local.get(function (localStorage) {
    update_crm_connection("crm_id_custom", "caller_id_custom");
    if (localStorage["show_open_crm_on_call_settings"] == "true") {
      if (localStorage["hit_on_ring"] == "true") {
        show_view("hit_on_ring_enable_custom");
        hide_view("hit_on_ring_disable_custom");
      } else {
        show_view("hit_on_ring_disable_custom");
        hide_view("hit_on_ring_enable_custom");
      }
    } else {
      hide_view("hit_on_ring_enable_custom");
      hide_view("hit_on_ring_disable_custom");
    }
    if (localStorage["show_sms_settings"] == "true") {
      hide_view("enable_custom_sms");
      hide_view("disable_custom_sms");
      if (localStorage["alert_sms"] == "true") {
        show_view("alert_incoming_sms_custom");
        show_view("alert_sms_enable_custom");
        hide_view("alert_sms_disable_custom");
      } else {
        show_view("alert_incoming_sms_custom");
        hide_view("alert_sms_enable_custom");
        show_view("alert_sms_disable_custom");
      }
      if (localStorage["alert_vm"] == "true") {
        show_view("alert_incoming_sms_custom");
        show_view("alert_vm_enable_custom");
        hide_view("alert_vm_disable_custom");
      } else {
        show_view("alert_incoming_sms_custom");
        hide_view("alert_vm_enable_custom");
        show_view("alert_vm_disable_custom");
      }
    } else {
      hide_view("alert_incoming_sms_custom");
    }
    if (localStorage["show_show_called_number_settings"] == "true") {
      if (localStorage["show_caller_id"] == "true") {
        show_view("called_custom_num_enable");
        hide_view("called_custom_num_disable");
      } else {
        show_view("called_custom_num_disable");
        hide_view("called_custom_num_enable");
      }
    } else {
      hide_view("called_custom_num_enable");
      hide_view("called_custom_num_disable");
    }
    if (localStorage["verified_number"] == "false") {
      if (localStorage["enable_msg"] == "false") {
        if (localStorage["show_sms_settings"] == "true") {
          hide_view("enable_custom_sms");
          show_view("disable_custom_sms");
        } else {
          hide_view("enable_msg_btn");
          hide_view("enable_custom_sms");
          chrome.storage.local.set({
            click_to_call: "true",
            click_to_sms: "false",
            ask_user: "false",
          });
          hide_view("disable_custom_sms");
        }
      } else {
        show_view("enable_msg_btn");
        if (localStorage["show_sms_settings"] == "true") {
          show_view("enable_custom_sms");
          hide_view("disable_custom_sms");
          if (localStorage["click_to_call"] == "true")
            update_checkbox("click_to_call_custom", true);
          else if (localStorage["click_to_sms"] == "true")
            update_checkbox("click_to_sms_custom", true);
          else if (localStorage["ask_user"] == "true")
            update_checkbox("ask_user_custom", true);
        } else {
          hide_view("enable_custom_sms");
          hide_view("disable_custom_sms");
        }
      }
    } else {
      if (localStorage["show_sms_settings"] == "true") {
        hide_view("enable_msg_btn");
        hide_view("enable_custom_sms");
        show_view("disable_custom_sms");
      } else {
        hide_view("enable_msg_btn");
        hide_view("enable_custom_sms");
        hide_view("disable_custom_sms");
      }
    }
    console.log(localStorage["show_voicemail_settings"],localStorage["show_call_forwarding_settings"],localStorage.enable_vm,localStorage.call_forward,localStorage["verified_number"])
    if (
      localStorage["show_voicemail_settings"] == "true" &&
      localStorage["show_call_forwarding_settings"] == "true"
    ) {
      if (
        localStorage["enable_vm"] == "true" &&
        localStorage["verified_number"] == "false"
      ) {
        show_view("enable_custom_vm");
        hide_view("disable_custom_vm");
        if(localStorage["recorded_audio_vm"]=="true"){
          hide_view("vm_custom_greeting_text");
          show_view("recording_audio_custom");
          show_view("recording_on_custom");
          hide_view("greeting_on_custom");
          console.log("recorded_vm", localStorage["recorded_vm"]);
          if(localStorage["recorded_vm"]!=undefined || localStorage["recorded_vm"]!=null)
          {
            change_audio_src(
              "recorded_voice_mail_audio_vm_custom",
              "recorded_voice_mail_src_vm_custom",
              localStorage["recorded_vm"]
            );
            show_view("play_record_audio_vm_custom");
          }
        }
        else{
          if (
            localStorage["vm_greeting"] == "" ||
            !(localStorage["vm_greeting"] != undefined)
          ) {
            var vm_greeting = "";
          } else {
            console.log("vm_greeting", localStorage["vm_greeting"]);
            var vm_greeting = localStorage["vm_greeting"];
            vm_greeting = decodeURIComponent(decodeURIComponent(vm_greeting));
            update_value("vm_custom_greeting_text", vm_greeting);
          }
        }
      } else {
        hide_view("enable_custom_vm");
        show_view("disable_custom_vm");
        // hide_view("vm_diable");
        if (
          localStorage.enable_vm != "true" &&
          localStorage["verified_number"] == "false" &&
          localStorage.call_forward == "true"
        ) {
          let accountSid = localStorage["sid"];
          let authToken = localStorage["authtoken"];
          let number = localStorage["twilio_number"];

          const twilio_url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/IncomingPhoneNumbers.json?PhoneNumber=${number}`;
          fetch(twilio_url, {
            method: "GET",
            headers: {
              Authorization: "Basic " + btoa(`${accountSid}:${authToken}`),
            },
          })
            .then((response) => response.json())
            .then((data) => {
              let voiceUrl = data.incoming_phone_numbers[0].voice_url;
              let urlParams = new URLSearchParams(voiceUrl);
              let forwardNumber = urlParams.get("forward_number");
              if (
                forwardNumber != "null" &&
                forwardNumber != "undefined" &&
                forwardNumber != null &&
                forwardNumber != undefined
              ) {
                chrome.storage.local.set({ forward_number: forwardNumber });
              }
              console.log("Forward Number:", forwardNumber);
            })
            .catch((error) => {
              console.error("Error fetching Twilio number details:", error);
            });
          // show_view("disable_custom_vm");
          hide_view("disable_custom_callforward");
          show_view("enable_custom_callforward");
          if (
            localStorage["forward_number"] != "null" &&
            localStorage["forward_number"] != "undefined" &&
            localStorage["forward_number"] != null &&
            localStorage["forward_number"] != undefined
          ) {
            update_value(
              "forward_number_custom",
              decodeURIComponent(localStorage["forward_number"])
            );
          }
        }
      }
    } else if (localStorage["show_voicemail_settings"] == "true") {
      console.log("svsdvsdvsdvs");
      if (
        localStorage["enable_vm"] == "true" &&
        localStorage["verified_number"] == "false"
      ) {
        show_view("enable_custom_vm");
        hide_view("disable_custom_vm");
        if (
          localStorage["vm_greeting"] == "" ||
          !(localStorage["vm_greeting"] != undefined)
        ) {
          var vm_greeting = "";
        } else {
          console.log("vm_greeting", localStorage["vm_greeting"]);
          var vm_greeting = localStorage["vm_greeting"];
          vm_greeting = decodeURIComponent(decodeURIComponent(vm_greeting));
          update_value("vm_custom_greeting_text", vm_greeting);
        }
      } else {
        hide_view("enable_custom_vm");
        show_view("disable_custom_vm");
        show_view("vm_diable");
      }
      hide_view("enable_custom_callforward");
      hide_view("disable_custom_callforward");
    } else if (localStorage["show_call_forwarding_settings"] == "true") {
      hide_view("vm_diable");
      if (
        localStorage.enable_vm != "true" &&
        localStorage["verified_number"] == "false" &&
        localStorage.call_forward == "true"
      ) {
        let accountSid = localStorage["sid"];
        let authToken = localStorage["authtoken"];
        let number = localStorage["twilio_number"];

        const twilio_url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/IncomingPhoneNumbers.json?PhoneNumber=${number}`;
        fetch(twilio_url, {
          method: "GET",
          headers: {
            Authorization: "Basic " + btoa(`${accountSid}:${authToken}`),
          },
        })
          .then((response) => response.json())
          .then((data) => {
            let voiceUrl = data.incoming_phone_numbers[0].voice_url;
            let urlParams = new URLSearchParams(voiceUrl);
            let forwardNumber = urlParams.get("forward_number");
            if (
              forwardNumber != "null" &&
              forwardNumber != "undefined" &&
              forwardNumber != null &&
              forwardNumber != undefined
            ) {
              chrome.storage.local.set({ forward_number: forwardNumber });
            }
            console.log("Forward Number:", forwardNumber);
          })
          .catch((error) => {
            console.error("Error fetching Twilio number details:", error);
          });
        show_view("disable_custom_vm");
        hide_view("disable_custom_callforward");
        show_view("enable_custom_callforward");
        if (
          localStorage["forward_number"] != "null" &&
          localStorage["forward_number"] != "undefined" &&
          localStorage["forward_number"] != null &&
          localStorage["forward_number"] != undefined
        ) {
          update_value(
            "forward_number_custom",
            decodeURIComponent(localStorage["forward_number"])
          );
        }
      } else {
        console.log(
          localStorage["show_call_forwarding_settings"],
          localStorage.enable_vm
        );
        show_view("disable_custom_vm");
        hide_view("enable_custom_callforward");
        show_view("disable_custom_callforward");
      }
    } else {
      console.log(
        localStorage["show_call_forwarding_settings"],
        localStorage.enable_vm
      );
      hide_view("enable_custom_callforward");
      hide_view("disable_custom_callforward");
      hide_view("enable_custom_vm");
      hide_view("disable_custom_vm");
    }
    console.log(
      "show_keyboard_shortcuts_settings",
      localStorage["show_keyboard_shortcuts_settings"]
    );
    if (localStorage["show_keyboard_shortcuts_settings"] == "true") {
      show_view("bottom_button_key_custom");
    } else hide_view("bottom_button_key_custom");
    if (localStorage["show_voicedrop_settings"] == "true") {
      show_view("bottom_button_voicemail_custom");
    } else hide_view("bottom_button_voicemail_custom");
    if (localStorage["show_crm_settings"] == "true")
      show_view("bottom_button_crm_custom");
    else hide_view("bottom_button_crm_custom");
    if (localStorage["show_change_caller_id_settings"] == "true")
      show_view("bottom_button_change_number_custom");
    else hide_view("bottom_button_change_number_custom");
  });
}
/***************************************************************  Common Setting functions ************************************************************/
function save_greeting_url(vm_greeting) {
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    sendAnalyticsUsage("Save_Voicemail_Greeting_url");
    chrome.storage.local.set({ vm_greeting: vm_greeting });
    state = "settings";
    set_voice_url(localStorage["twilio_number"], state);
  });
}
function save_forward_number(forward_number) {
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    sendAnalyticsUsage("Save_forward_number");
    notify_user("log_div", "log", "Call Forwarding Number is saved");
    // localStorage["forward_number"] = forward_number;
    chrome.storage.local.set({ forward_number: forward_number });
    state = "settings";
    set_voice_url(localStorage["twilio_number"], state);
  });
}

function crm_show_hide(id) {
  hide_view("domain_manual");
  var crms = [
    "manual_script",
    "manual_script_set",
    "crm_1",
    "crm_1_set",
    "crm_2",
    "crm_2_set",
    "crm_3",
    "crm_3_set",
    "crm_4",
    "crm_4_set",
    "crm_5",
    "crm_5_set",
    "crm_6",
    "crm_6_set",
    "crm_7",
    "crm_7_set",
    "crm_8_set",
    "crm_8",
    "crm_9",
    "crm_9_set",
    "crm_10",
    "crm_10_set",
    "crm_11",
    "crm_11_set",
    "crm_12",
    "crm_12_set",
    "crm_13",
    "crm_13_set",
  ];
  crms.forEach(function (element, index) {
    if (element == id) {
      show_view(element);
      if (element == "manual_script") {
        show_view("domain_manual");
        show_view("manual_script_notes_crm");
      }
    } else {
      hide_view(element);
    }
  });
}

function update_user_action(screen, action) {
  chrome.storage.local.get(
    ["sid", "identity", "usr_email", "chrome_usr_id", "unique_id"],
    function (localStorage) {
      var sidd = null,
        clientnm = null,
        usr_email = null,
        chrome_usr_id = null;
      if (localStorage["sid"] != undefined) sidd = localStorage["sid"];
      if (localStorage["identity"] != undefined)
        clientnm = localStorage["identity"];
      if (localStorage["usr_email"] != undefined)
        usr_email = localStorage["usr_email"];
      if (localStorage["chrome_usr_id"] != undefined)
        chrome_usr_id = localStorage["chrome_usr_id"];
      if (localStorage["unique_id"] != undefined) {
        var settings = {
          method: "POST",
          body: JSON.stringify({
            unique_id: localStorage["unique_id"],
            sid: sidd,
            client_name: clientnm,
            email: usr_email,
            chrome_usr_id: chrome_usr_id,
            screen: screen,
            action: action,
          }),
        };
        fetch(update_user_action_url, settings)
          .then((respons) => respons.json())
          .then((result) => {});
      }
    }
  );
}
/***************************************************************  Chrome permissin settings ************************************************************/
function get_user_email() {
  // Google auth removed: do not fetch profile info.
  return;
}

function check_already_exist() {
  fetch(check_already_exist_url, {
    body: JSON.stringify({
      email: localStorage["usr_email"],
      unique_id: localStorage["unique_id"],
      chrome_usr_id: localStorage["chrome_usr_id"],
    }),
    method: "POST",
  })
    .then((respons) => respons.json())
    .then((result) => {
      if (result.exists_diff_id) {
        // notify_user("log_div","log","Failed! </br> You are using the extension in different browser.</br> Please remove the extension and reuse");
        state = "Already_exist";
        chrome.storage.local.set({ already_exist: "true" });
      } else {
        chrome.storage.local.set({ already_exist: "false" });
      }
      chrome.storage.local.set({ alreadyExist_user: result.exists });
      chrome.alarms.create("update_ui", { when: Date.now() + 5000 });
      // setTimeout(function(){ update_ui(state)},5000);
    });
}

function chrome_signIn() {
  // Google auth removed.
  state = "ready";
  update_ui("ready");
}

function get_microphone_permission() {
  update_user_action("permission", "microphone permission button clicked.");
}
function notify_user(div_id, id, text) {
  show_view(div_id);
  update_log(id, text);

  chrome.alarms.create("hide_view_log_div", { when: Date.now() + 750 });
}
function notify_error(div_id, id, text) {
  show_view(div_id);
  update_log(id, text);
  chrome.alarms.create("hide_view_log_div", { when: Date.now() + 15000 });
  // setTimeout(function(){
  //   update_log(id,"");
  //   hide_view(div_id);
  // },15000);
}

/***************************************************************  Voicedrops ************************************************************/
function new_voice_mail_record() {
  chrome.storage.local.get(
    ["unique_id", "call_tab_id"],
    function (localStorage) {
      // sendAnalyticsUsage("New_Voicedrop_record");
      var timeStampNow = new Date().getTime();
      var params = {
        aCustomParameter: "voice_mail",
        uid: localStorage["unique_id"],
        time: timeStampNow,
        action: "voice_mail"
      };
      // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
      //   message: "make_call",
      //   data: params,
      // });
      chrome.runtime.sendMessage({
        message: "make_call",
        data: params,
      });
      // Twilio.Device.connect(params);
    }
  );
}

function new_voice_mail_record_vm() {
  chrome.storage.local.get(
    ["unique_id", "call_tab_id"],
    function (localStorage) {
      // sendAnalyticsUsage("New_Voicedrop_record");
      var timeStampNow = new Date().getTime();
      var params = {
        aCustomParameter: "voice_mail_vm",
        uid: localStorage["unique_id"],
        time: timeStampNow,
        action: "voice_mail_vm"
      };
      chrome.runtime.sendMessage({
        message: "make_call",
        data: params,
      });
    }
  );
}

function new_voice_mail_record_vm_custom() {
  chrome.storage.local.get(
    ["unique_id", "call_tab_id"],
    function (localStorage) {
      // sendAnalyticsUsage("New_Voicedrop_record");
      var timeStampNow = new Date().getTime();
      var params = {
        aCustomParameter: "voice_mail_vm_custom",
        uid: localStorage["unique_id"],
        time: timeStampNow,
        action: "voice_mail_vm_custom"
      };
      chrome.runtime.sendMessage({
        message: "make_call",
        data: params,
      });
    }
  );
}

function stop_voice_mail_record() {
  chrome.storage.local.get(
    ["Customer_status", "identity", "usr_email", "Person_name", "call_tab_id"],
    function (localStorage) {
      // Twilio.Device.disconnectAll();
      // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
      //   message: "disconnect_all",
      // });
      chrome.runtime.sendMessage({
        message: "disconnect_all",
      });

      if (
        localStorage["Customer_status"] == "Activation_code" ||
        localStorage["Customer_status"] == "local_licensed"
      ) {
        enterprise_status = {
          status: "online",
          timestamp: new Date().getTime(),
          client_name: localStorage["identity"],
          email_address: localStorage["usr_email"],
          Name: localStorage["Person_name"],
        };
        addSyncMap(localStorage["identity"], enterprise_status);
      }
    }
  );
}

function play_voice_mail_function(url) {
  chrome.storage.local.get(["sid", "authtoken"], function (localStorage) {
    var settings = {
      method: "POST",
      body: JSON.stringify({
        sid: localStorage.sid,
        token: localStorage.authtoken,
        callSid: connection.parameters.CallSid,
        url: encodeURIComponent(url),
        app_sid: app_sid,
      }),
    };
    fetch(play_voice_mail, settings)
      .then((respons) => respons.json())
      .then((result) => {});
  });
}

function voicedrop_button() {
  chrome.storage.local.get(["voicedrop_record"], function (localStorage) {
    if (localStorage.voicedrop_record == "true") {
      hide_view("btn");
      show_view("btn_stop");
      hide_view("play_record_audio");
      hide_view("bottom_buttons");
      hide_view("back_to_vd_setting");
    } else {
      hide_view("btn_stop");
      show_view("btn");
    }
  });
}

function show_voicedrops() {
  chrome.storage.local.get(["voice_mail_records"], function (localStorage) {
    if (
      localStorage["voice_mail_records"] != undefined &&
      localStorage["voice_mail_records"] !== "null" &&
      localStorage["voice_mail_records"].length != 0
    ) {
      vd_log = JSON.parse(localStorage.voice_mail_records);
      console.log("vd_log", vd_log);
      var vd_log_var = "";
      var vd_names = Object.keys(vd_log);
      var vds_name = "";
      if(vd_names.length==0){
        vd_log_var=`<p class="voicedrop_left_align">NO VOICEDROP FOUND</p>`;
      }
      else{
      for (var i = vd_names.length - 1; i >= 0; i--) {
        element = vd_names[i];
        if (typeof vd_log[element] == "object") {
          vd_log[element] = vd_log[element]["url"];
        }
        body =
          '<audio controls controlsList = "nodownload" class="vd_audio" ><source src="' +
          vd_log[element] +
          '" /></audio>';
        var vd_name = element;
        if (element.length > 16) {
          vds_name = element.substr(0, 14) + "...";
        } else vds_name = element;
        vd_log_var +=
          "<div class='list-group-item vd_inbox_item'><div class='vd_update' id='update_" +
          vd_name +
          "_" +
          vd_log[element] +
          "'>UPDATE</div><b><div class='vd_name'>" +
          vds_name +
          "</div></b><a href = '" +
          vd_log[element] +
          "' download><img src='img/download.png' class='vm_download' style='left:200px; top:34px;' title='Download voicemail'></a><div class = 'trash_vd' id = 'delete_" +
          vd_name +
          "'><img src='img/delete.png' class='fa_trash_vd' title='Delete voicedrop'></i></div><div class='vd_body'>" +
          body +
          "</div></div>";

        //   let item = `<div class='list-group-item vd_inbox_item'>
        //   <div class='action-wrapper vd_test'>
        //   <div>
        //     <b>${vds_name}</b>
        //   </div>
        //     <div class='vd_element'>
        //       <div class='vd_update' id='update_${vd_name}_${vd_log[element]}'>UPDATE</div>
        //       <div>
        //       <a href = '${vd_log[element]}' download>
        //         <img src='img/download.png' class='vm_download' title='Download voicemail'>
        //       </a>
        //       </div>
        //       <div class = 'trash_vd' id = 'delete_${vd_name}'>
        //         <img src='img/delete.png' class='fa_trash_vd' title='Delete voicedrop'></i>
        //       </div>
        //     </div>
        //   </div>
        //   <audio controls controlsList = "nodownload" class="vd_audio" ><source src="${vd_log[element]}"/></audio>
        // </div>`

        // vd_log_var+= item;
        }
      }
      update_log("vd_inbox", vd_log_var);
    }
    else{
      vd_log_var=`<p class="voicedrop_left_align">NO VOICEDROP FOUND</p>`;
      update_log("vd_inbox", vd_log_var);
    }

    console.log("voice drop list");
    console.log(localStorage);
  });
}

/*************************************************************** send DTMF tones on call  ************************************************************/

function send_Digits(num) {
  // chrome.storage.local.get(["call_tab_id"], function (localStorage) {
  //   show_view("phone_number_div");
  //   hide_view("dial_num");
  //   chrome.tabs.sendMessage(localStorage["call_tab_id"], {
  //     message: "send_Digits",
  //     num: num,
  //   });
  // });

  chrome.runtime.sendMessage({
    message: "send_Digits",
    num: num,
  });
}

/***************************************************************  Help topic settings ************************************************************/

function help_crm_topic() {
  update_ui("crm_help");
}
function help_exten_topic() {
  update_ui("extension_help");
}
function help_twilio_topic() {
  update_ui("twilio_help");
}
function open_feedback() {
  update_ui("open_feedback");
}
function open_page() {
  window_open("http://localhost:3000/");
}
function cid_enable(checked) {
  if (checked == "checked") {
    chrome.storage.local.set({ cid: "true" });
  } else chrome.storage.local.set({ cid: "false" });
}

/***************************************************************  Send Feedback ************************************************************/

function submit_feedback(feedback, email) {
  chrome.storage.local.get(
    ["usr_email", "Customer_status", "extension_type"],
    function (localStorage) {
      if (email != undefined) {
        Email_ID = email;
      } else {
        Email_ID = localStorage["usr_email"];
      }
      fetch(send_feedback, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: feedback,
          email: Email_ID,
          status: localStorage["Customer_status"],
          state: state,
          extension: localStorage["extension_type"],
          type: "support",
        }),
      }).then((respons) => {
        hide_view("feedback");
        show_view("log_div_black");
        update_log("log_black", "Thank You. We will get back to you soon.");
        chrome.alarms.create("hide_view_log_blk", { when: Date.now() + 4000 });
        // setTimeout(function(){hide_view("log_div_black");},4000);
        update_ui("get_help");
      });
    }
  );
}
function get_help(get_state) {
  help_state = get_state;
  update_ui("get_help");
}
function open_general_settings() {
  if (state == "advanced_settings") {
    state = "settings";
    update_ui(state);
  }
  if (help_state == "general_setting") {
    update_ui(state);
  } else if (help_state == "login") {
    update_ui(state);
  } else if (help_state == "sign_in_google") {
    update_ui(state);
  }
  hide_view("get_help");
}

/*************************************************************** Open Facebook page ************************************************************/

function contact_form() {
  sendAnalyticsUsage("Open_facebook_page");
  window_open("https://fb.me/twilioautodialer");
}

/***************************************************************  Keyboard Shortcuts ************************************************************/
function keyboard_shortcuts() {
  chrome.storage.local.get(function (localStorage) {
    update_ui("keyboard_shortcuts");
    var key_log_var = "";
    key = "*";
    key_log_var +=
      "<div class='list-group-item key_inbox_item'><div class='key_inbox'><div class='short_cut_key'>" +
      key +
      "</div><div class='key_dial_number'><input placeholder = 'Enter the number or url' class='input_text' id='number_" +
      key +
      "' style='position:relative;' value='" +
      localStorage[key] +
      "'></input></div></div></div></div>";
    for (var i = 0; i < 10; i++) {
      var key = "*" + i;
      if (localStorage[key] !== undefined) {
        key_log_var +=
          "<div class='list-group-item key_inbox_item'><div class='key_inbox'><div class='short_cut_key'>" +
          key +
          "</div><div class='key_dial_number'><input placeholder = 'Enter the number or url' class='input_text' id='number_" +
          key +
          "' style='position:relative;' value='" +
          localStorage[key] +
          "'></input></div></div></div></div>";
      } else {
        key_log_var +=
          "<div class='list-group-item key_inbox_item'><div class='key_inbox'><div class='short_cut_key'>" +
          key +
          "</div><div class='key_dial_number'><input placeholder = 'Enter the number or url' class='input_text' id='number_" +
          key +
          "' style='position:relative;'></input></div></div></div></div>";
      }
      update_log("key_inbox", key_log_var);
    }
  });
}
function store_key_shortcut(value, key) {
  console.log("store_key_shortcut", value, key);
  key = key.split("number_").join("");
  console.log("store_key_shortcut", value, key);
  key = key.toString();
  var store_obj = {};
  store_obj[key] = value;
  chrome.storage.local.set(store_obj);
  notify_user("log_div", "log", "Keyboard Shortcut is saved.");
}
function short_cut_call(to_phone_number) {
  sendAnalyticsUsage("ShortCut_call");
  to_phone_number = to_phone_number.split("(").join("");
  to_phone_number = to_phone_number.split(")").join("");
  to_phone_number = to_phone_number.split("-").join("");
  to_phone_number = to_phone_number.split(" ").join("");
  shortcut_key = to_phone_number.substring(0, 2);
  chrome.storage.local.get(
    [to_phone_number, shortcut_key],
    function (localStorage) {
      if (localStorage[to_phone_number] != undefined) {
        call(localStorage[to_phone_number], to_phone_number);
      } else if (localStorage[shortcut_key] != undefined) {
        call(localStorage[shortcut_key], to_phone_number);
      } else {
        notify_user(
          "log_div",
          "log",
          "Failed! </br> check the shortcut key and try again."
        );
      }
    }
  );
}
/*************************************************************** Mute and Unmute on a call ************************************************************/
function mute_call() {
  // chrome.storage.local.get(["call_tab_id"], (localStorage) => {
  //   sendAnalyticsUsage("mute_call");
  //   chrome.tabs.sendMessage(localStorage["call_tab_id"], {
  //     message: "mute_call",
  //   });
  // });
  chrome.runtime.sendMessage({
    message: "mute_call",
  });
}
function unmute_call() {
  // chrome.storage.local.get(["call_tab_id"], (localStorage) => {
  //   sendAnalyticsUsage("unmute_call");
  //   chrome.tabs.sendMessage(localStorage["call_tab_id"], {
  //     message: "unmute_call",
  //   });
  // });
  chrome.runtime.sendMessage({
    message: "unmute_call",
  });
}

/*************************************************************** Pause and un pause auto dialing ************************************************************/
function unpause_auto_dial() {
  if (Incall.length > 0) {
    auto_call = "unpaused";
    notify_user("log_div", "log", "Auto Dial unpaused");
    if (connection._status != "open") {
      call(Incall[0], "from_call_auto");
      Incall.splice(0, 1);
      auto_dial_loop();
    }
  }
}

function pause_auto_dial() {
  if (Incall.length > 0) {
    sendAnalyticsUsage("pause_auto_dial");
    auto_call = "paused";
    notify_user("log_div", "log", "Auto Dial paused");
  }
}

function get_spam_numbers(){
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    hide_view("general_settings");
    hide_view("advanced_settings");
    hide_view("custom_settings");
    show_view("spam_numbers_list");
    fetch(spam_number_list_url+"?phonenumbers="+localStorage["twilio_number"].replace('+',''), {
      method: "GET",
    })
    .then((respons) => respons.json())
    .then((result) => {
      data_list="";
      console.log(typeof(result));
      if(result!=null){
        result.forEach(number => {
          data_spam="<div class='spam_inner'><div class='spam_inner_inner'>"+number+"</div><img src='img/delete.png' class='spam_trash' title='unblock spam'></div>";
          data_list=data_spam+data_list;
        })
      }
      else{
        data_list='<div>NO BLOCKED NUMBERS</div>'
      }
      update_log("listofspam_numbers",data_list);
    });
 
  })
}

/*************************************************************** Get token fo a sync ************************************************************/

function get_token() {
  chrome.storage.local.get(
    [
      "twilio_service_sid",
      "activate_code",
      "sid",
      "unique_id",
      "identity",
      "usr_email",
      "Person_name",
      "presence_status",
      "call_tab_id",
      "registered",
    ],
    function (localStorage) {
      if (localStorage["twilio_service_sid"] != undefined) {
        var service_sid = localStorage["twilio_service_sid"];
      } else {
        var service_sid = "no_service";
      }
      fetch(get_token_url, {
        body: JSON.stringify({
          sid: localStorage["sid"],
          activation_code: localStorage["activate_code"],
          unique_id: localStorage["unique_id"],
          service_sid: service_sid,
          app_sid: app_sid,
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          chrome.storage.local.set({
            twilio_access_token: result["token"],
            twilio_identity: result["identity"],
            twilio_service_sid: result["service_sid"],
            twilio_token_timestamp: parseInt(result["expire"]) * 1000,
          });
          console.log(
            localStorage.presence_status,
            localStorage.registered,
            localStorage.twiliocallislicensed
          );
          if (
            localStorage["presence_status"] == "true" &&
            (localStorage["registered"] == true ||
              localStorage["registered"] == "true")
          ) {
            // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
            //   message: "create_syncClient",
            //   twilio_access_token: result["token"],
            //   identity: result["identity"],
            //   usr_email: localStorage["usr_email"],
            //   Person_name: localStorage["Person_name"],
            // });
            chrome.runtime.sendMessage({
              message: "create_syncClient",
              twilio_access_token: result["token"],
              identity: result["identity"],
              usr_email: localStorage["usr_email"],
              Person_name: localStorage["Person_name"],
            });
          }
          /*syncClient = new Twilio.Sync.Client(result["token"]);
      syncClient.map("auto_dialer_status").then(function(map) {
          map.on("itemUpdated",updatestatus);
       });
       syncClient.map("auto_dialer_status").then(function(map) {
           map.on("itemAdded",updatestatus);
       });
       enterprise_status = {
            status : "online",
            timestamp: new Date().getTime(),
            client_name: result["identity"],
            email_address:localStorage["usr_email"],
            Name:localStorage["Person_name"]}
       addSyncMap(localStorage["Person_name"],enterprise_status);*/
        });
    }
  );
}

/*************************************************************** add item to sync ************************************************************/

function shutdown_map() {}
function addSyncMap(client_name, enterprise_status) {
  chrome.storage.local.get(
    [
      "presence_status",
      "registered",
      "twilio_access_token",
      "twiliocallislicensed",
      "call_tab_id",
    ],
    function (localStorage) {
      if (
        localStorage["presence_status"] == "true" ||
        localStorage["presence_status"] == true
      ) {
        console.log("addSyncMap", client_name, enterprise_status);
        // chrome.tabs.sendMessage(localStorage["call_tab_id"], {
        //   message: "addSyncMap",
        //   enterprise_status: enterprise_status,
        //   client_name: client_name,
        // });
        chrome.runtime.sendMessage({
          message: "addSyncMap",
          enterprise_status: enterprise_status,
          client_name: client_name,
        });
      } else {
        if (!presence_warning_shown) {
          console.warn("Presence status is disabled for the account");
          presence_warning_shown = true;
        }
      }
      // setTimeout(function(){
      /*if(localStorage.hasOwnProperty("presence_status") && localStorage["presence_status"] == "true" && (localStorage["registered"] == true || localStorage["registered"] == "true") && (localStorage["twiliocallislicensed"] == true || localStorage["twiliocallislicensed"] == "true") ){
    if(typeof syncClient === "undefined" || typeof syncClient === undefined){
        get_token();
        return;
    }
  if(syncClient.connectionState == "connected"){
      syncClient.map('auto_dialer_status').then(function(map) {
        map.set(client_name, enterprise_status).then(function(item) {
          console.log('Added: ', item.key);
        }).catch(function(err) {
          console.error(err);
        });
      });
    }
    else{
      if(state == "ready"){
        syncClient = new Twilio.Sync.Client(localStorage["twilio_access_token"]);
      }
    }
  }*/
    }
  );
}
function updatestatus(data) {
  get_enterprise_status();
}

/*************************************************************** Register App using Activation code ************************************************************/

function register_user_activate_code(activate_code) {
  chrome.storage.local.get(function (localStorage) {
    console.log("activate_code", activate_code);
    fetch(get_user_details, {
      body: JSON.stringify({
        code: activate_code,
        unique_id: localStorage["unique_id"],
        action: "get_sid_token",
        email: localStorage["usr_email"],
      }),
      method: "POST",
    })
      .then((respons) => respons.json())
      .then((result) => {
        console.log(result[0]);
        if (result[0].result == "none") {
          notify_user("log_div", "log", "Activate code is invalid");
        } else if (result[0].result == "get_sid") {
          chrome.storage.local.set({ activate_code: activate_code });
          notify_user(
            "log_div",
            "log",
            "Activate code is not activated.<br> Please enter sid and token"
          );
          state = "register_page";
          update_ui(state);
        } else if (result[0].result == "expired") {
          notify_user("log_div", "log", result[0].reason);
        } else if (result[0].result == "Used") {
          notify_user("log_div", "log", result[0].reason);
        } else {
          chrome.storage.local.set({
            activate_code: activate_code,
            Customer_status: "Activation_code",
            registered: "true",
            app_sid: result[0].app_sid,
          });

          if (localStorage["usr_email"] != undefined) {
            if (
              localStorage["registered"] == true ||
              localStorage["registered"] == "true"
            )
              chrome.runtime.setUninstallURL(
                uninstall_url +
                  "?thank_you=" +
                  btoa(localStorage["usr_email"]) +
                  "&user=" +
                  btoa("Activation_code") +
                  "&state=" +
                  btoa("Registered") +
                  "&unique=" +
                  btoa(localStorage["unique_id"]),
                fn_test
              );
            else
              chrome.runtime.setUninstallURL(
                uninstall_url +
                  "?thank_you=" +
                  btoa(localStorage["usr_email"]) +
                  "&user=" +
                  btoa("Activation_code") +
                  "&state=" +
                  btoa("Unregistered") +
                  "&unique=" +
                  btoa(localStorage["unique_id"]),
                fn_test
              );
          }
          chrome.storage.local.set({
            saved_template: result[0].Templates,
            twiliocallislicensed: "true",
            sid: result[0].sid,
            show_settings: result[0].show_settings,
            authtoken: result[0].auth_token,
          });
          extensionIconSettings(
            { color: [0, 0, 0, 0] },
            "",
            "VoIP Softphone is enabled."
          );
          if (result[0].show_settings) {
            get_custom_settings(activate_code);
          }

          if (result[0].expiry_time * 1000 > new Date().getTime() + 86400000) {
            chrome.storage.local.set({
              license_expiry: new Date().getTime() + 86400000,
            });
          } else {
            chrome.storage.local.set({
              license_expiry: result[0].expiry_time * 1000,
            });
          }
          if (
            result[0].crm_type == null ||
            result[0].crm_type == "" ||
            result[0].crm_type == undefined
          )
            localStorage["crm_type"] = "select";
          else
            update_CRM(
              result[0].crm_type,
              result[0].crm,
              result[0].first_param,
              result[0].second_param,
              result[0].third_param,
              result[0].fourth_param,
              "update_now"
            );
          result[0].Shortcut_key = JSON.parse(result[0].Shortcut_key);
          for (var key in result[0].Shortcut_key) {
            if (key === "length" || !result[0].Shortcut_key.hasOwnProperty(key))
              continue;
            var store_obj = {};
            store_obj[key] = result[0].Shortcut_key[key];
            chrome.storage.local.set(store_obj);
          }
          if (result[0].enable_sms == "YES") {
            enable_mesg("checked");
          } else {
            enable_mesg("unchecked");
          }
          if (result[0].enable_voicemail == "YES") {
            enable_VM("checked");
          } else {
            if (result[0].Call_forwarding == "YES") {
              chrome.storage.local.set({
                call_forward: "true",
                forward_number: result[0].call_forwarding_number,
              });
            } else {
              chrome.storage.local.set({ call_forward: "false" });
            }
            enable_VM("unchecked");
          }
          if (result[0].enable_sync == "YES") {
            chrome.storage.local.set({ presence_status: "true" });
            get_token();
          } else chrome.storage.local.set({ presence_status: "false" });
          if (result[0].route_inbound == "YES") {
            chrome.storage.local.set({ change_inbound_number: "true" });
          } else chrome.storage.local.set({ change_inbound_number: "false" });
          if (result[0].click_to == "CALL")
            click_to_tag("checked", "uncheck", "uncheck");
          if (result[0].click_to == "SMS")
            click_to_tag("uncheck", "checked", "uncheck");
          if (result[0].click_to == "ASK")
            click_to_tag("uncheck", "uncheck", "checked");
          chrome.storage.local.set({
            vm_greeting: encodeURIComponent(result[0].voicemail_greeting),
            activation_code_client_phonenumbers: result[0].client_phonenumbers,
          });
          if (
            result[0].client_phonenumbers != "" &&
            result[0].client_phonenumbers != "null" &&
            result[0].client_phonenumbers != null
          ) {
            result[0].client_phonenumbers = JSON.parse(
              result[0].client_phonenumbers
            );
            if (Object.keys(result[0].client_phonenumbers).length == 1) {
              for (var key in result[0].client_phonenumbers) {
                if (
                  key === "length" ||
                  !result[0].client_phonenumbers.hasOwnProperty(key)
                )
                  continue;
                chrome.storage.local.set({
                  identity: result[0].client_phonenumbers[0]["client"],
                  twilio_number:
                    result[0].client_phonenumbers[0]["phone_number"],
                });
                update_client_name(result[0].client_phonenumbers[0]["client"]);
                break;
              }
              if (result[0].client_phonenumbers[0]["phone_number"] != "") {
                state = "ready";
                set_voice_url(
                  result[0].client_phonenumbers[0]["phone_number"],
                  state
                );
                update_ui(state);
              } else {
                register_client(
                  result[0].sid,
                  result[0].auth_token,
                  result[0].client_phonenumbers[0]["client"]
                );
              }
            } else if (Object.keys(result[0].client_phonenumbers).length > 1) {
              state = "select_client";
              identity_set = false;
              for (var i = 0; i < result[0].client_phonenumbers.length; i++) {
                if (
                  localStorage["usr_email"] ==
                  result[0].client_phonenumbers[i]["email"]
                ) {
                  identity_set = true;
                  chrome.storage.local.set({
                    identity: result[0].client_phonenumbers[i]["client"],
                    twilio_number:
                      result[0].client_phonenumbers[i]["phone_number"],
                  });
                  if (result[0].client_phonenumbers[i]["phone_number"] == "") {
                    register_client(
                      result[0].sid,
                      result[0].auth_token,
                      result[0].client_phonenumbers[i]["client"]
                    );
                    break;
                  } else {
                    state = "ready";
                    set_voice_url(
                      result[0].client_phonenumbers[i]["phone_number"],
                      state
                    );
                    update_ui(state);
                    break;
                  }
                }
              }
              if (identity_set == false) {
                if (result[0].allow_authorised_users == "YES") {
                  state = "enterprise_login_screen";
                  notify_user(
                    "log_div",
                    "log",
                    "You do not have access from this email address."
                  );
                }
              }
              if (!identity_set || result[0].allow_authorised_users != "YES") {
                for (var i = 0; i < result[0].client_phonenumbers.length; i++) {
                  if (
                    result[0].client_phonenumbers[i]["phone_number"] == "" ||
                    typeof result[0].client_phonenumbers[i]["phone_number"] ==
                      null ||
                    typeof result[0].client_phonenumbers[i]["phone_number"] ==
                      undefined
                  ) {
                    avl_cli_list +=
                      "<div id='" +
                      result[0].client_phonenumbers[i]["client"] +
                      "_' class='user_client'>" +
                      result[0].client_phonenumbers[i]["client"] +
                      "</div>";
                  } else
                    avl_cli_list +=
                      "<div id='" +
                      result[0].client_phonenumbers[i]["client"] +
                      "_" +
                      result[0].client_phonenumbers[i]["phone_number"] +
                      "' class='user_client'>" +
                      result[0].client_phonenumbers[i]["client"] +
                      "</div>";
                }
                /*for(var i=0;i<result[0].client_phonenumbers.length;i++){
                update_log("select_cli",result[0].client_phonenumbers[i]["client"]+'<img src="img/drop_down.png" class=drop_down>');
                localStorage["identity"] = result[0].client_phonenumbers[i]["client"];
                if(result[0].client_phonenumbers[i]["phone_number"] == "" || typeof(result[0].client_phonenumbers[i]["phone_number"]) == null || typeof(result[0].client_phonenumbers[i]["phone_number"]) == undefined){
                  localStorage["twilio_number"] = "";
                }
                else{
                  localStorage["twilio_number"] = result[0].client_phonenumbers[i]["phone_number"];
                }
                break;
              }*/
                update_span("client_list", "");
                append_list("client_list", avl_cli_list);
                // state = "select_client";
                update_ui(state);
              }
            } else {
              show_view("client_name_div");
              temp_activate_code = "exist";
              self.clients.matchAll().then((clients) => {
                clients.forEach((client) =>
                  client.postMessage({
                    type: "temp_activate_code",
                    temp_activate_code: temp_activate_code,
                  })
                );
              });
              register_client(result[0].sid, result[0].auth_token);
            }
            chrome.storage.local.get(["identity"], function (result) {
              update_client_name(result["identity"]);
            });
          } else {
            show_view("client_name_div");
            temp_activate_code = "exist";
            self.clients.matchAll().then((clients) => {
              clients.forEach((client) =>
                client.postMessage({
                  type: "temp_activate_code",
                  temp_activate_code: temp_activate_code,
                })
              );
            });
            register_client(result[0].sid, result[0].auth_token);
          }
          var voicedrops = {};
          chrome.storage.local.get(["identity"], function (localStorage) {
            var obj = JSON.parse(result[0].Voicedrops);
            var vd_name = Object.keys(obj);
            for (var i = 0; i < Object.keys(obj).length; i++) {
              var client_array = obj[vd_name[i]]["client"];
              if (client_array == "undefined" || client_array == undefined) {
                voicedrops[vd_name[i]] = obj[vd_name[i]];
              } else {
                if (
                  client_array.includes(localStorage["identity"]) ||
                  client_array.includes("all_clients")
                ) {
                  voicedrops[vd_name[i]] = obj[vd_name[i]];
                }
              }
            }
            voicedrops = JSON.stringify(voicedrops);
            chrome.storage.local.set({
              voice_mail_records: voicedrops,
            });
          });

          if (
            result[0].add_notes_crm == "YES" ||
            result[0].add_notes_crm == "true"
          ) {
            chrome.storage.local.set({ crm_write_notes: "true" });
            set_sms_url();
          } else {
            chrome.storage.local.set({ crm_write_notes: "false" });
          }
        }
      });
  });
}

function save_credentials(sid, token) {
  chrome.storage.local.get(["activate_code"], function (result) {
    activation_code = localStorage["activate_code"];
    fetch(save_credential, {
      body: JSON.stringify({
        activation_code: activation_code,
        sid: sid,
        token: token,
      }),
      method: "POST",
    }).then((respons) => {
      register_user_activate_code(activation_code);
    });
  });
}
function update_client_name() {
  fetch(get_user_details, {
    body: JSON.stringify({
      code: localStorage["activate_code"],
      unique_id: localStorage["unique_id"],
      client_name: localStorage["identity"],
      action: "update_client_name",
    }),
    method: "POST",
  }).then((respons) => {
    console.log("updated client_name");
  });
}

function selected_client() {
  state = "ready";
  chrome.storage.local.get(["twilio_number"], function (localStorage) {
    set_voice_url(localStorage["twilio_number"], "ready");
    getIdentityAndToken();
  });
}

function get_enterprise_activation(activate_code) {
  chrome.storage.local.get(["usr_email", "unique_id"], function (localStorage) {
    if (activate_code == "OfO7j") {
      fetch(get_test_license, {
        body: JSON.stringify({
          code: activate_code,
          email: localStorage["usr_email"],
          unique_id: localStorage["unique_id"],
        }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          console.log(result);
          if (result["license_expired"] == false) {
            chrome.storage.local.get({
              twiliocallislicensed: true,
              license_expiry: parseInt(result["license_expiry"]) * 1000,
              app_sid: result["app_sid"],
              activate_code: activate_code,
            });
            show_view("client_name_div");
            temp_activate_code = "exist";
            self.clients.matchAll().then((clients) => {
              clients.forEach((client) =>
                client.postMessage({
                  type: "temp_activate_code",
                  temp_activate_code: temp_activate_code,
                })
              );
            });
            register_client(result["sid"], result["token"], "wwww");
          } else {
            notify_user("log_div", "log", "Please get activation_code");
          }
        });
    } else {
      register_user_activate_code(activate_code);
    }
  });
}

/*function getLocalIPs(callback) {
    var ips = [];

    var RTCPeerConnection = window.RTCPeerConnection ||
        window.webkitRTCPeerConnection || window.mozRTCPeerConnection;

    var pc = new RTCPeerConnection({
        iceServers: []
    });
    pc.createDataChannel('');
    
    pc.onicecandidate = function(e) {
        if (!e.candidate) { // Candidate gathering completed.
            pc.close();
            callback(ips);
            return;
        }
        var ip = /^candidate:.+ (\S+) \d+ typ/.exec(e.candidate.candidate)[1];
        if (ips.indexOf(ip) == -1) // avoid duplicate entries (tcp/udp)
            ips.push(ip);
    };
    pc.createOffer(function(sdp) {
        pc.setLocalDescription(sdp);
    }, function onerror() {});
}*/

/*************************************************************** Get enterprise presence  ************************************************************/
function get_enterprise_status() {
  // chrome.storage.local.get(["call_tab_id"], function (localStorage) {
  //   chrome.tabs.sendMessage(localStorage["call_tab_id"], {
  //     message: "get_enterprise_status",
  //   });
  // });
  chrome.runtime.sendMessage({
    message: "get_enterprise_status",
  });
}

function update_enterprise_status(page) {
  console.log(page);
  var status_log_var = "";
  if (page.items.length > 0) {
    for (i = 0; i < page.items.length; i++) {
      var client = page.items[i].descriptor.key;
      var client_fullname = client;
      if (client.length > 11) {
        client = client.substr(0, 9) + "...";
      }
      var name = page.items[i].descriptor.data.Name;
      if (name.trim() == "") {
        name = page.items[i].descriptor.data.email_address
          ? page.items[i].descriptor.data.email_address
          : "-";
      }
      if (name.length > 18) name = name.substr(0, 15) + "...";

      if (
        new Date().getTime() - page.items[i].descriptor.data.timestamp >
          250000 ||
        page.items[i].descriptor.data.status == "offline"
      ) {
        status_log_var +=
          "<div class='list-group-item import_item' id='" +
          client_fullname +
          "' ><div class='client'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'>" +
          client +
          "</font></div><div class='name'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'> : " +
          name +
          "</font></div><div class = 'status_icon' id='status_" +
          client +
          "' title='Offline'><img src='img/red_icon.png' class='icon_png'></div></div>";
      } else if (page.items[i].descriptor.data.status == "busy")
        status_log_var +=
          "<div class='list-group-item import_item' id='" +
          client_fullname +
          "' ><div class='client'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'>" +
          client +
          "</font></div><div class='name'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'> : " +
          name +
          "</font></div><div class = 'status_icon' id='status_" +
          client +
          "' title='Busy'><img src='img/yellow_icon.jpg' class='icon_png'></div></div>";
      else
        status_log_var +=
          "<div class='list-group-item import_item' id='" +
          client_fullname +
          "' ><div class='client'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'>" +
          client +
          "</font></div><div class='name'><font style='font-size: 14px;padding: 10px;position: relative;top: 6px;'> : " +
          name +
          "</font></div><div class = 'status_icon' id='status_" +
          client +
          "' title='Online'><img src='img/green_icon.png' class='icon_png'></div></div>";
    }
    update_log("present_status", status_log_var);
  }
}

function open_dialer_page() {
  window_open("http://localhost:3000/main-page/");
}
function help_video_topic() {
  update_ui("help_video");
  fetch(video_url, {
    method: "POST",
  })
    .then((respons) => respons.json())
    .then((result) => {
      // changes
      update_log("videos_topic", result.data);
    });
}

function open_videos(url) {
  console.log(url);
  window_open(url);
}

/*************************************************************** Add notes to CRM   ************************************************************/
function add_crm_notes(from, to, callorsms, note_content, direction) {
  chrome.storage.local.get(["identity","voicedrop_used"], function (localStorage) {
    var client = "";
    console.log(from, to);
    if (callorsms == "Call") {
      if (direction == "Inbound")
        client = "Answered by " + localStorage["identity"];
      else client = "Called by " + localStorage["identity"];
      fetch(update_contact_url, {
        body: JSON.stringify({ call_sid: note_content }),
        method: "POST",
      })
        .then((respons) => respons.json())
        .then((result) => {
          note_content = "duration : " + result.duration;
          if(localStorage['voicedrop_used']=="true")
          {
            note_content=note_content+" voicedrop :used";
            chrome.storage.local.set({voicedrop_used:"false"});
          }
          write_notes(from, to, client, callorsms, note_content, direction);
          console.log("result", result);
        });
    } else if (callorsms == "Missed Call") {
      note_content = "Missed call";
      client = "Not answered";
      write_notes(from, to, client, callorsms, note_content, direction);
    } else {
      client = "Sent by " + localStorage["identity"];
      console.log(from, to, client, callorsms, note_content, direction);
      write_notes(from, to, client, callorsms, note_content, direction);
    }
  });
}
// write_notes("3024404084","3024404084","client","Call","Missed call","Outbound");
function write_notes(from, to, client, callorsms, note_content, direction) {
  chrome.storage.local.get(function (localStorage) {
    console.log(
      "write_notes",
      from,
      to,
      client,
      callorsms,
      note_content,
      direction
    );
    if (
      localStorage["crm_write_notes"] != undefined &&
      localStorage["crm_write_notes"] == "true"
    ) {
      var crm_type = localStorage["crm_type"];
      switch (crm_type) {
        case "nil":
          console.log("Notes url: ", localStorage["notes_url"]);
          if (localStorage["notes_url"])
            manual_crm_update_notes(
              from,
              to,
              client,
              callorsms,
              note_content,
              direction
            );
          break;
        case "1":
          if (localStorage["api_key_1"])
            insightly_update_notes(
              from,
              to,
              client,
              callorsms,
              note_content,
              direction
            );
          break;
        case "2":
          if (localStorage["api_key_2"] && localStorage["agile_domain"])
            agile_update_notes(
              from,
              to,
              client,
              callorsms,
              note_content,
              direction
            );
          break;
        case "3":
          if (localStorage["hubspot_portal_id"])
            hubspot_update_notes(
              from,
              to,
              client,
              callorsms,
              note_content,
              direction
            );
          break;
        case "5":
          zoho_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "4":
          salesforce_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "6":
          dynamic_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "8":
          freshsales_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "9":
          podio_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "11":
          followupboss_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        case "12":
          pipedrive_update_notes(
            from,
            to,
            client,
            callorsms,
            note_content,
            direction
          );
          break;
        default:
          break;
      }
    }
  });
}
function pipedrive_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  chrome.storage.local.get(
    ["pipedrive_contact_info", "api_key_12"],
    function (localStorage) {
      note_content =
        note_content + ". From:" + from + ". To:" + to + " " + client;
      if (direction == "Inbound") {
        contact = from.substring(from.length - 10);
        param = from;
      } else {
        contact = to.substring(to.length - 10);
        param = to;
      }
      var contact_info = pipedrive(contact, param, "update_notes", function () {
        console.log("pipedrive_update_notes ");
        if (localStorage["pipedrive_contact_info"] != "null") {
          var title = direction + " " + callorsms;
          note_content = title + " : " + note_content;
          var contact_info = JSON.parse(localStorage["pipedrive_contact_info"]);
          var url =
            "https://api.pipedrive.com/v1/notes?api_token=" +
            localStorage["api_key_12"];
          var jsondata =
            '{"content": "' +
            note_content +
            '","person_id": "' +
            contact_info.id +
            '"}';
          fetch(url, {
            method: "POST",
            headers: {
              "Content-type": "application/json",
            },
            body: jsondata,
          })
            .then((respons) => respons.json())
            .then((resp) => {
              console.log("notes updated");
            })
            .catch((err) => {
              console.log("notes updated error", err);
            });
          chrome.storage.local.set({ pipedrive_contact_info: "null" });
        }
      });
    }
  );
}
function followupboss_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = followupboss(contact, param, "update_notes", function () {
    chrome.storage.local.get(
      ["followupboss_contact_info", "api_key_11"],
      function (localStorage) {
        if (localStorage["followupboss_contact_info"] != "null") {
          var title = direction + " " + callorsms;
          var contact_info = JSON.parse(
            localStorage["followupboss_contact_info"]
          );
          console.log("contact_info", contact_info.type);
          if (callorsms == "Call") {
            var url = "https://api.followupboss.com/v1/calls";
            var duration = note_content.split("duration : ").join("");
            note_content =
              note_content + ". From:" + from + ". To:" + to + " " + client;
            var jsondata =
              '{"phone": "' +
              from +
              '","note": "' +
              note_content +
              '","personId": "' +
              contact_info.id +
              '","isIncoming":0,"duration":"' +
              duration +
              '"}';
          } else {
            var url = "https://api.followupboss.com/v1/notes";
            note_content =
              note_content + ". From:" + from + ". To:" + to + " " + client;
            var jsondata =
              '{"subject": "' +
              title +
              '","body": "' +
              note_content +
              '","personId": "' +
              contact_info.id +
              '","isHtml":0}';
          }
          fetch(url, {
            method: "POST",
            headers: {
              Authorization: "Basic  " + btoa(localStorage["api_key_11"]),
              "Content-type": "application/json",
            },
            body: jsondata,
          })
            .then((respons) => respons.json())
            .then((resp) => {
              console.log("notes updated");
            })
            .catch((err) => {
              console.log("notes updated error");
            });
          chrome.storage.local.set({ followupboss_contact_info: "null" });
        }
      }
    );
  });
}
function insightly_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  note_content = note_content + ". From:" + from + ". To:" + to + " " + client;
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
    // var contact_info = insightly_crm(contact,from,"Contacts","update_notes");
  } else {
    contact = to.substring(to.length - 10);
    param = from;
  }
  var contact_info = insightly_crm(
    contact,
    param,
    "Contacts",
    "update_notes",
    function () {
      chrome.storage.local.get(
        ["insightly_contact_info", "api_key_1"],
        function (localStorage) {
          if (localStorage["insightly_contact_info"] != "null") {
            var title = direction + " " + callorsms;
            var contact_info = JSON.parse(
              localStorage["insightly_contact_info"]
            );
            console.log("contact_info", contact_info.type);
            var url = "https://api.na1.insightly.com/v2.1/Notes";
            if (contact_info.type == "CONTACT")
              var jsondata =
                '{"TITLE": "' +
                title +
                '","BODY": "' +
                note_content +
                '","LINK_SUBJECT_ID": "' +
                contact_info.id +
                '","LINK_SUBJECT_TYPE": "' +
                contact_info.type +
                '","OWNER_USER_ID": ' +
                contact_info.owner_id +
                ',"DATE_CREATED_UTC": "2019-07-11 03:10:21","DATE_UPDATED_UTC": "2019-07-11 03:10:21", "VISIBLE_TO": "Everyone", "FILE_ATTACHMENTS": [ ],"NOTELINKS": [{ "NOTE_LINK_ID": 1,"NOTE_ID": 2,"CONTACT_ID": ' +
                contact_info.id +
                ',"ORGANISATION_ID": null,      "OPPORTUNITY_ID": null,"PROJECT_ID": null,"LEAD_ID": null }]}';
            else
              var jsondata =
                '{"TITLE": "' +
                title +
                '","BODY": "' +
                note_content +
                '","LINK_SUBJECT_ID": "' +
                contact_info.id +
                '","LINK_SUBJECT_TYPE": "' +
                contact_info.type +
                '","OWNER_USER_ID": ' +
                contact_info.owner_id +
                ',"DATE_CREATED_UTC": "2019-07-11 03:10:21","DATE_UPDATED_UTC": "2019-07-11 03:10:21", "VISIBLE_TO": "Everyone", "FILE_ATTACHMENTS": [ ],"NOTELINKS": [{ "NOTE_LINK_ID": 1,"NOTE_ID": 2,"LEAD_ID": ' +
                contact_info.id +
                ',"ORGANISATION_ID": null,      "OPPORTUNITY_ID": null,"PROJECT_ID": null,"CONTACT_ID": null }]}';
            fetch(url, {
              method: "POST",
              headers: {
                Authorization: "Basic " + localStorage["api_key_1"],
                "Content-type": "application/json",
              },
              body: jsondata,
            })
              .then((respons) => respons.json())
              .then((resp) => {
                console.log("notes updated");
              })
              .catch((err) => {
                console.log("notes updated error", err);
              });
            chrome.storage.local.set({ insightly_contact_info: "null" });
          }
        }
      );
    }
  );
}
function manual_crm_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  note_content = note_content + ". From:" + from + ". To:" + to + " " + client;
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = native_crm(contact, param, "update_notes", function () {
    chrome.storage.local.get(
      ["notes_url", "manual_contact_info"],
      function (localStorage) {
        console.log("Notes url: ", localStorage["notes_url"]);
        if (localStorage["manual_contact_info"] != "null") {
          var title = direction + " " + callorsms;
          var contact_info = JSON.parse(localStorage["manual_contact_info"]);
          var url = localStorage["notes_url"];
          var jsondata = JSON.stringify({
            subject: title,
            description: note_content,
            contact_info: [contact_info],
          });
          fetch(url, {
            method: "POST",
            headers: {
              "Content-type": "application/json",
            },
            body: jsondata,
          })
            .then((respons) => respons.json())
            .then((resp) => {
              console.log("notes updated");
            })
            .catch((err) => {
              console.log("notes updated error", err);
            });
          chrome.storage.local.set({ manual_contact_info: "null" });
        }
      }
    );
  });
}

function hubspot_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  note_content = note_content + ". From:" + from + ". To:" + to + " " + client;
  console.log("hubspot_update_notes");
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = hubspot_crm(contact, param, "update_notes", function () {
    chrome.storage.local.get(
      ["hubspot_contact_info", "hubspot_access_token"],
      function (localStorage) {
        if (localStorage["hubspot_contact_info"] != "null") {
          var title = direction + " " + callorsms;
          console.log(
            "hubspot_contact_info",
            localStorage["hubspot_contact_info"]
          );
          var contact_info = JSON.parse(localStorage["hubspot_contact_info"]);
          console.log("contact_info", contact_info);
          var url = "https://api.hubspot.com/crm/v3/objects/notes";
          var hs_timestamp =
            new Date().getFullYear() +
            "-" +
            ("0" + (new Date().getMonth() + 1)).slice(-2) +
            "-" +
            ("0" + new Date().getDate()).slice(-2) +
            "T" +
            ("0" + new Date().getHours()).slice(-2) +
            ":" +
            ("0" + new Date().getMinutes()).slice(-2) +
            ":" +
            ("0" + new Date().getSeconds()).slice(-2) +
            "Z";
          var jsondata =
            '{ "properties": { "hs_timestamp": "' +
            hs_timestamp +
            '", "hs_note_body": "' +
            title +
            " " +
            note_content +
            '", "hubspot_owner_id": "' +
            contact_info["owner_id"] +
            '"}}';
          fetch(url, {
            method: "POST",
            headers: {
              "content-type": "application/json",
              Authorization: " Bearer " + localStorage["hubspot_access_token"],
              Accept: "application/json",
            },
            body: jsondata,
          })
            .then((respons) => respons.json())
            .then((resp) => {
              console.log("notes added");
              var note_id = resp["id"];
              var update_url =
                "https://api.hubspot.com/crm/v3/objects/notes/" +
                note_id +
                "/associations/contact/" +
                contact_info["id"] +
                "/note_to_contact";
              fetch(update_url, {
                method: "PUT",
                headers: {
                  "Content-type": "application/json",
                  Authorization:
                    "Bearer " + localStorage["hubspot_access_token"],
                },
              })
                .then((respons) => respons.json())
                .then((resp) => {
                  console.log("notes updated");
                });
            })
            .catch((err) => {
              console.log("notes updated error", err);
            });
          chrome.storage.local.set({ hubspot_contact_info: "null" });
        }
      }
    );
  });
}
function agile_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  note_content = note_content + ". From:" + from + ". To:" + to + " " + client;
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = agile_crm(contact, param, "update_notes", function () {
    chrome.storage.local.get(
      ["agile_domain", "agile_contact_info", "api_key_2"],
      function (localStorage) {
        if (localStorage["agile_contact_info"] != "null") {
          var title = direction + " " + callorsms;
          var contact_info = JSON.parse(localStorage["agile_contact_info"]);
          var url =
            "https://" +
            localStorage["agile_domain"] +
            ".agilecrm.com/dev/api/notes/";
          var jsondata =
            '{"subject": " ' +
            title +
            '","description": "' +
            note_content +
            '","contact_ids": ["' +
            contact_info.id +
            '"]}';
          fetch(url, {
            method: "POST",
            headers: {
              Authorization: "Basic  " + localStorage["api_key_2"],
              "Content-type": "application/json",
            },
            body: jsondata,
          })
            .then((respons) => respons.json())
            .then((resp) => {
              console.log("notes updated");
            })
            .catch((err) => {
              console.log("notes updated error", err);
            });
          chrome.storage.local.set({ agile_contact_info: "null" });
        }
      }
    );
  });
}

function zoho_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  note_content = note_content + ". From:" + from + ". To:" + to + " " + client;
  if (direction == "Inbound") {
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = zoho_crm(
    contact,
    param,
    "Contacts",
    "update_notes",
    function () {
      chrome.storage.local.get(
        ["zoho_contact_info", "zoho_access_token"],
        function (localStorage) {
          if (localStorage["zoho_contact_info"] != "null") {
            var title = direction + " " + callorsms;
            var contact_info = JSON.parse(localStorage["zoho_contact_info"]);
            var url = "https://www.zohoapis.com/crm/v2/Notes";
            var jsondata =
              '{"data": [{"Note_Title": "' +
              title +
              '","Note_Content": "' +
              note_content +
              '","Parent_Id": "' +
              contact_info.id +
              '","se_module": "' +
              contact_info.type +
              '"}]}';
            fetch(url, {
              method: "POST",
              headers: {
                Authorization:
                  "Zoho-oauthtoken " + localStorage["zoho_access_token"],
                "Content-type": "application/json",
              },
              body: jsondata,
            })
              .then((respons) => respons.json())
              .then((resp) => {
                console.log("notes updated");
              })
              .catch((err) => {
                console.log("notes updated error", err);
              });
            chrome.storage.local.set({ zoho_contact_info: "null" });
          }
        }
      );
    }
  );
}

function freshsales_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  chrome.storage.local.get(
    ["domain_url", "api_key_8"],
    function (localStorage) {
      fetch(
        freshsales_crm_write_notes_url +
          "?from=" +
          from +
          "&to=" +
          to +
          "&client=" +
          client +
          "&note_type=" +
          callorsms +
          "&note_content=" +
          note_content +
          "&direction=" +
          direction +
          "&domain=" +
          localStorage["domain_url"] +
          "&first_param=" +
          localStorage["api_key_8"]
      )
        .then((respons) => respons.json())
        .then((result) => {
          console.log("result", result);
        });
    }
  );
}

function salesforce_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  if (direction == "Inbound") {
    note_content = note_content + ". From:" + from + ". To:" + to;
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    note_content = note_content + ". From:" + from + ". To:" + to;
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = salesforce_crm(
    contact,
    param,
    "update_notes",
    function () {
      chrome.storage.local.get(
        [
          "salesforce_contact_info",
          "salesforce_instance_url",
          "salesforce_instance_url",
          "salesforce_owner_id",
        ],
        function (localStorage) {
          if (localStorage["salesforce_contact_info"] != "null") {
            var title = direction + " " + callorsms;
            var contact_info = JSON.parse(
              localStorage["salesforce_contact_info"]
            );
            var url =
              localStorage["salesforce_instance_url"] +
              "/services/data/v59.0/sobjects/Note";
            var jsondata =
              '{"Body":"' +
              note_content +
              '","Title":"' +
              title +
              '","OwnerId":"' +
              localStorage["salesforce_owner_id"] +
              '","IsPrivate":true,"ParentId":"' +
              contact_info.id +
              '"}';
            fetch(url, {
              method: "POST",
              headers: {
                Authorization:
                  "Bearer " + localStorage["salesforce_instance_url"].trim(),
                "Content-type": "application/json",
              },
              body: jsondata,
            })
              .then((respons) => respons.json())
              .then((resp) => {
                console.log("notes updated");
              })
              .catch((err) => {
                console.log("notes updated error");
              });
            chrome.storage.local.set({ salesforce_contact_info: "null" });
          }
        }
      );
    }
  );
}

function podio_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  if (direction == "Inbound") {
    value = note_content+" direction:"+direction+" From:"+from + " To:" + to;
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    value = note_content+" direction:"+direction+" From:"+from + " To:" + to;
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = podio_crm(
    contact,
    param,
    "Contacts",
    "update_notes",
    function () {
      chrome.storage.local.get(
        ["podio_contact_info", "podio_contact_info","podio_access_token"],
        function (localStorage) {
          if (localStorage["podio_contact_info"] != "null") {
            var title = direction + " " + callorsms;
            // note_content = title + " : " + note_content;
            var contact_info = JSON.parse(localStorage["podio_contact_info"]);
            var url =
              "https://api.podio.com/comment/item/" +
              contact_info["item_id"] +
              "/";
            fetch(url, {
              method: "POST",
              headers: {
                Authorization:
                  "Bearer " +  localStorage["podio_access_token"],
                "Content-type": "application/json",
              },
              body: JSON.stringify({value}),
            })
              .then((respons) => respons.json())
              .then((resp) => {
                console.log("notes updated");
              })
              .catch((err) => {
                console.log("notes updated error", err);
              });
            chrome.storage.local.set({ podio_contact_info: "null" });
          }
        }
      );
    }
  );
}

function dynamic_update_notes(
  from,
  to,
  client,
  callorsms,
  note_content,
  direction
) {
  if (direction == "Inbound") {
    note_content = note_content + ". From:" + from + ". To:" + to;
    contact = from.substring(from.length - 10);
    param = from;
  } else {
    note_content = note_content + ". From:" + from + ". To:" + to;
    contact = to.substring(to.length - 10);
    param = to;
  }
  var contact_info = dynamic_crm(
    contact,
    param,
    "Contacts",
    "update_notes",
    function () {
      chrome.storage.local.get(
        ["dynamic_contact_info", "dynamic_contact_info", "domain_url"],
        function (localStorage) {
          if (localStorage["dynamic_contact_info"] != "null") {
            var title = direction + " " + callorsms;
            var contact_info = JSON.parse(localStorage["dynamic_contact_info"]);
            var url =
              "https://" +
              localStorage["domain_url"] +
              "/api/data/v9.0/annotations";
            var jsondata =
              '{"subject": "' + title + '","notetext": "' + note_content + '"}';
            fetch(url, {
              method: "POST",
              headers: {
                Authorization:
                  "Bearer " + localStorage["dynamic_access_token"].trim(),
                "Content-type": "application/json; charset=utf-8",
                Accept: "application/json",
                Prefer: "return=representation",
                Prefer:
                  'odata.include-annotations="OData.Community.Display.V1.FormattedValue"',
              },
              body: jsondata,
            })
              .then((respons) => respons.json())
              .then((response) => {
                annotation_id = response["annotationid"];
                var inset_annotation_url =
                  "https://" +
                  localStorage["domain_url"] +
                  "/api/data/v9.0/" +
                  contact_info.id +
                  "/" +
                  contact_info.type +
                  "/$ref";
                var jsondata_final =
                  '{"@odata.id": "https://' +
                  localStorage["domain_url"] +
                  "/api/data/v9.0/annotations(" +
                  annotation_id +
                  ')"}';
                fetch(inset_annotation_url, {
                  method: "POST",
                  headers: {
                    Authorization:
                      "Bearer " + localStorage["dynamic_access_token"].trim(),
                    "Content-type": "application/json; charset=utf-8",
                    Accept: "application/json",
                    Prefer: "return=representation",
                    Prefer:
                      'odata.include-annotations="OData.Community.Display.V1.FormattedValue"',
                  },
                  body: jsondata_final,
                })
                  .then((respons) => respons.json())
                  .then((response) => {
                    console.log("notes updated");
                  })
                  .catch((err) => {
                    console.log("notes updated error", err);
                  });
              })
              .catch((err) => {
                console.log("notes updated error 1", err);
              });
            chrome.storage.local.set({ dynamic_contact_info: "null" });
          }
        }
      );
    }
  );
}
/*************************************************************** Get Custom settings for enterprise users only   ************************************************************/
function get_custom_settings(activate_code) {
  fetch(show_agent_settings, {
    body: JSON.stringify({ activation_code: activate_code }),
    method: "POST",
  })
    .then((respons) => respons.json())
    .then((response) => {
      if (response.display_exists != "none") {
        if (response.SMS == "YES") {
          chrome.storage.local.set({ show_sms_settings: "true" });
        } else {
          chrome.storage.local.set({ show_sms_settings: "false" });
        }
        if (response.voicemail == "YES") {
          chrome.storage.local.set({ show_voicemail_settings: "true" });
        } else {
          chrome.storage.local.set({ show_voicemail_settings: "false" });
        }
        if (response.call_forwarding == "YES") {
          chrome.storage.local.set({ show_call_forwarding_settings: "true" });
        } else {
          chrome.storage.local.set({ show_call_forwarding_settings: "false" });
        }
        if (response.open_crm_on_call == "YES") {
          chrome.storage.local.set({ show_open_crm_on_call_settings: "true" });
        } else {
          chrome.storage.local.set({ show_open_crm_on_call_settings: "false" });
        }
        if (response.crm_settings == "YES") {
          chrome.storage.local.set({ show_crm_settings: "true" });
        } else {
          chrome.storage.local.set({ show_crm_settings: "false" });
        }
        if (response.voicedrop == "YES") {
          chrome.storage.local.set({ show_voicedrop_settings: "true" });
        } else {
          chrome.storage.local.set({ show_voicedrop_settings: "false" });
        }
        if (response.add_notes_crm == "YES") {
          chrome.storage.local.set({ show_add_notes_to_crm_settings: "true" });
        } else {
          chrome.storage.local.set({ show_add_notes_to_crm_settings: "false" });
        }
        if (response.change_caller_id == "YES") {
          chrome.storage.local.set({ show_change_caller_id_settings: "true" });
        } else {
          chrome.storage.local.set({ show_change_caller_id_settings: "false" });
        }
        if (response.keyboard_shortcuts == "YES") {
          chrome.storage.local.set({
            show_keyboard_shortcuts_settings: "true",
          });
        } else {
          chrome.storage.local.set({
            show_keyboard_shortcuts_settings: "false",
          });
        }
        if (response.show_called_number == "YES") {
          chrome.storage.local.set({
            show_show_called_number_settings: "true",
          });
        } else {
          chrome.storage.local.set({
            show_show_called_number_settings: "false",
          });
        }
      } else {
        chrome.storage.local.set({ show_settings: "NO" });
      }
    });
}

function open_policy() {
  window_open(privacy_policy);
}

function open_call_transfer() {
  var trans_call_var = "";
  update_ui("call_transfer");
  var call_transfer_item = [];
  chrome.storage.local.get(function (localStorage) {
    if (localStorage["call_transfer_item"] != undefined) {
      call_transfer_item = JSON.parse(localStorage["call_transfer_item"]);
      call_transfer_item.forEach(function (element, index) {
        to_number = element.trim();
        to_number = to_number.replace(/-/g, "");
        to_number = to_number.split(".").join("");
        to_number = to_number.split("(").join("");
        to_number = to_number.split(")").join("");
        to_number = to_number.split(" ").join("");
        body = to_number;
        if (localStorage[to_number] == undefined) {
          if(to_number != ""){
            trans_call_var +=
              "<div class='list-group-item trans_num_list_item' id = 'trans_call_" +
              index +
              "'><div class='dialer_Number'  id = 'trans_call_" +
              to_number +
              "'><font><b>" +
              body +
              "</b></font></div><div class = 'trash_item' style='top:0px;' id = '" +
              index +
              "'><img src='img/delete.png'></img></div><div id='trans_icons'><div id='add_" +
              to_number +
              "' title='Add conference' class='add_conf'>CONF</div><div id = 'blind_" +
              to_number +
              "' title='Blind call transfer' class='blind_transfer'>BLIND</div><div id='warm_" +
              to_number +
              "' title='Warm call transfer' class='warm_transfer'>WARM</div></div></div>";
          }
        } else {
          body = localStorage[to_number];
          if (body.length > 18) {
            body = body.substr(0, 15) + "...";
          }
          if(body==""){
            trans_call_var +=
              "<div class='list-group-item trans_num_list_item' id = 'trans_call_" +
              index +
              "'><div class='dialer_Number' id = 'trans_call_" +
              to_number +
              "'><font><b>" +
              body +
              "</b> - " +
              to_number +
              "</font></div><div class = 'trash_item' style='top:0px;' id = '" +
              index +
              "'><img src='img/delete.png'></img></div><div id='trans_icons'><div id='add_" +
              to_number +
              "' title='Add conference' class='add_conf'>CONF</div><div id = 'blind_" +
              to_number +
              "' title='Blind call transfer' class='blind_transfer'>BLIND</div><div id='warm_" +
              to_number +
              "' title='Warm call transfer' class='warm_transfer'>WARM</div></div></div>";
          }
        }
      });
    } else {
      trans_call_var +=
        '<div class="list-group-item trans_num_list_item" style="text-align: center;font-size: 16px;margin-top: 13px;"> No tranfer call numbers</div>';
    }
    update_log("trans_num_list", trans_call_var);
  });
}

function save_call_transfer_number(transfer_number) {
  chrome.storage.local.get(["call_transfer_item"], function (localStorage) {
    console.log("transfer_number",transfer_number);
    notify_user("log_div", "log", "Call Transfer Number is saved");
    // localStorage["call_transfer_item"].push(transfer_number);
    if (
      localStorage["call_transfer_item"] != "undefined" &&
      localStorage["call_transfer_item"] != undefined
    ) {
      var call_transfer_list = JSON.parse(localStorage["call_transfer_item"]);
      call_transfer_list.push(transfer_number);
    } else {
      var call_transfer_list = [];
      call_transfer_list.push(transfer_number);
    }
    // localStorage.setItem('call_transfer_item', JSON.stringify(call_transfer_list));
    chrome.storage.local.set({
      call_transfer_item: JSON.stringify(call_transfer_list),
    });
  });
}

function delete_trans_call_item(index) {
  console.log("delete index", index);
  chrome.storage.local.get(["call_transfer_item"], function (localStorage) {
    var call_transfer_item = JSON.parse(localStorage["call_transfer_item"]);
    call_transfer_item.splice(index, 1);
    chrome.storage.local.set({
      call_transfer_item: JSON.stringify(call_transfer_item),
    });
  });
}

function submit_call_transfer(number, type) {
  var url = "";
  if (type == "warm") {
    url = warm_call_transfer_url;
  } else if (type == "blind") {
    url = blind_call_transfer_url;
  } else if (type == "add") {
    url = add_conf_url;
  }
  update_ui(state);
  console.log("connection", connection, number, url);
  if (connection != undefined && connection._status == "open") {
    var callsid = connection.parameters.CallSid;
    if (connection._direction == "INCOMING") {
      var callerId = connection.parameters.From.split("+");
      console.log("callerId", callerId);
      callerId = "+" + callerId[1];
      var direction = "inbound";
    } else {
      var callerId = connection.parameters.To;
      var direction = "outbound";
    }
    console.log("call tranfer", url, callsid, number);
    chrome.storage.local.get(
      ["sid", "localStorage", "twilio_number", "authtoken"],
      function (localStorage) {
        fetch(url, {
          body: JSON.stringify({
            callsid: callsid,
            number: encodeURIComponent(number.trim().replace(/[\u202A-\u202E\u200B-\u200F\u2060-\u2064]/g, '')),
            action: "start",
            sid: localStorage.sid,
            token: localStorage.authtoken,
            callerId: encodeURIComponent(callerId),
            direction: direction,
            twilio_number: encodeURIComponent(localStorage["twilio_number"].trim()),
            app_sid: app_sid,
          }),
          method: "POST",
        }).then(function (result) {
          // console.log("sd",result);
          // conf_name = result;
          var_warm_list =
            '<span id="trans_conf_list">' +
            number +
            '</span><img title="Hangup transfer call" class="hangup_trans_call" id="' +
            callsid +
            '" src="img/hang_up.png" width="24%" height="24%" style="margin-left: 5px;margin-top: 5px;cursor: pointer;">';
          update_log("trans_nums", var_warm_list);
        });
      }
    );
  }
}
function open_sigin_video() {
  window_open("https://youtu.be/vjZ0MKN5ozg");
}

function hangup_transcall(trans_sid) {
  chrome.storage.local.get(
    ["sid", "localStorage", "twilio_number", "authtoken"],
    function (localStorage) {
      fetch(hangup_trans_call_url, {
        body: JSON.stringify({
          callsid: trans_sid,
          sid: localStorage["sid"],
          token: localStorage["authtoken"],
          app_sid: app_sid,
        }),
        method: "POST",
      }).then(function (result) {
        console.log("result", result);
        var_warm_list = "";
        update_log("trans_nums", var_warm_list);
      });
    }
  );
}

function auto_dial_loop() {
  console.log("Incall.length", Incall.length);
  if (auto_dial_loop_url == "start" && Incall.length < 2) {
    check_auto_dial_loop();
    set_dial_loop_url = setInterval(function () {
      if (auto_dial_loop_url == "start" && Incall.length < 2) {
        check_auto_dial_loop();
      }
    }, 300000);
  } else {
    clearInterval(set_dial_loop_url);
  }
}
function check_auto_dial_loop() {
  console.log("get_dial_num_url", get_dial_num_url);
  if (get_dial_num_url != "") {
    chrome.storage.local.get(["client_name"], function (localStorage) {
      fetch(get_dial_num_url + "?client_name=" + localStorage["client_name"], {
        method: "GET",
      }).done(function (result) {
        console.log("add_dial_numbers", result);
        added_dialer_list(result);
      });
    });
  }
}
function email_live_support(email) {
  if (email.trim() != "" && email.indexOf("@") > 1) {
    fetch(live_support_email, {
      data: JSON.stringify({ email: email, page: "chrome sign in" }),
      method: "POST",
    }).then(function (data) {
      // console.log("result",data);
      notify_user("log_div", "log", "Thank you. We will send an email");
    });
  } else {
    notify_user("log_div", "log", "Please enter the valid email");
  }
}

function purchase_number(number) {
  var number = number
    .split('<img src="img/drop_down.png" class="drop_down">')
    .join("");
  chrome.storage.local.get(["app_sid"], function (localStorage) {
    app_sid = localStorage["app_sid"];
    fetch(purchase_number_url, {
      body: JSON.stringify({
        number: number,
        app_sid: localStorage["app_sid"],
      }),
      method: "POST",
    }).then(function (result) {
      chrome.storage.local.set({ twilio_number: number });
      console.log("result", result);
      update_ui("enter_client");
    });
  });
}

function get_min_left(email) {
  fetch(get_min_left_license, {
    method: "POST",
    body: JSON.stringify({ email: email }),
  }).then(function (result) {
    result = JSON.parse(result);
    if (result.status) {
      update_span(
        "more_license",
        result.minutes_left + " min left. <br>Get more"
      );
    }
    console.log("result", result);
  });
}

function get_payment() {
  chrome.storage.local.get(["usr_email"]["activate_code"], function (localStorage) {
    if(localStorage["activate_code"]){
      window_open(
        "http://localhost:3000/billing"
      );
    }
    else{
      window_open(
        "http://localhost:3000/dialer/?email=" + localStorage["usr_email"]
      );
    }
  });
}
chrome.alarms.onAlarm.addListener(function (event) {
  switch (event.name) {
    case "hide_view_log_blk":
      hide_view("log_div_black");
      break;
    case "hide_view_log_div":
      console.log("hide_view_log_div")
      hide_view("log_div");
      update_log("log", "");
      break;
    case "hide_view_log_div_gr":
      update_log("log", "");
      update_log("log_green", "");
      hide_view("log_div");
      hide_view("log_div_green");
      break;
    case "update_ui":
      update_ui(state);
      break;
    case "call_flash":
      call_flash();
      break;
    case "reload_app":
      reload_app();
      break;
    case "checkAndGetToken":
      checkAndGetToken();
      break;
    case "get_dynamic_token":
      get_dynamic_token();
      break;
    case "get_podio_token":
      get_podio_token();
      break;
    case "salesforce_grant_token":
      salesforce_grant_token();
      break;
    case "alert_vm":
      alert_vm();
      break;
    case "alert_inbox_sms":
      alert_inbox_sms();
      break;
    case "update_status":
      update_status();
      break;
  }
});

self.addEventListener("sync", async function (event) {
  console.log(event);
  switch (event.tag) {
    case "get_temp_values":
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) =>
          client.postMessage({
            type: "get_temp_values",
            temp_sid: temp_sid,
            temp_token: temp_token,
            temp_client: temp_client,
            temp_api_key_1: temp_api_key_1,
            temp_agile_domain: temp_agile_domain,
            temp_api_key_2_usr: temp_api_key_2_usr,
            temp_api_key_2_key: temp_api_key_2_key,
            temp_api_key_3: temp_api_key_3,
            temp_callback_url: temp_callback_url,
            temp_domain_url: temp_domain_url,
            temp_notes_url: temp_notes_url,
            temp_zoho_protocol: temp_zoho_protocol,
            temp_zoho_org_id: temp_zoho_org_id,
            temp_dynamic_domain_name: temp_dynamic_domain_name,
            temp_dynamic_app_id: temp_dynamic_app_id,
            temp_sugar_domain_name: temp_sugar_domain_name,
            temp_sugar_uname: temp_sugar_uname,
            temp_sugar_psw: temp_sugar_psw,
            temp_freshsales_domain_name: temp_freshsales_domain_name,
            temp_api_key_8: temp_api_key_8,
            temp_podio_app_id: temp_podio_app_id,
            temp_zendesk_name: temp_zendesk_name,
            temp_zendesk_email: temp_zendesk_email,
            temp_zendesk_password: temp_zendesk_password,
            temp_followupboss_domain: temp_followupboss_domain,
            temp_pipedrive_domain: temp_pipedrive_domain,
            temp_api_key_11: temp_api_key_11,
            temp_api_key_12: temp_api_key_12,
            temp_monday_domain: temp_monday_domain,
            temp_api_key_13: temp_api_key_13,
            temp_array: get_template_array(),
            connection: connection,
            temp_activate_code: temp_activate_code,
          })
        );
      });
      await onconnect_message();
      break;
    case "skip_callback_url":
      skip_callback_url();
      break;
    case "back_to_inbox":
      back_to_inbox();
      break;
    case "get_call_log":
      get_call_log();
      break;
    case "auto_dialer_list":
      auto_dialer_list();
      break;
    case "hangup":
      hangup();
      break;
    case "takeCall":
      takeCall();
      break;
    case "create_template":
      create_template();
      break;
    case "help_twilio_topic":
      help_twilio_topic();
      break;
    case "help_exten_topic":
      help_exten_topic();
      break;
    case "help_crm_topic":
      help_crm_topic();
      break;
    case "back_to_write_msg":
      back_to_write_msg();
      break;
    case "back_to_sms":
      back_to_sms();
      break;
    case "refresh_vm_inbox":
      refresh_vm_inbox();
      break;
    case "refresh_inbox":
      refresh_inbox();
      break;
    case "update_settings":
      update_settings();
      break;
    case "back_settings":
      back_settings();
      break;
    case "IN_voicemails":
      chrome.storage.local.set({
        last_check_vm_timestamp: Date.now(),
      });
      IN_voicemails();
      break;
    case "go_inbox":
      go_inbox();
      break;
    case "open_page":
      open_page();
      break;
    case "back_to_dialing":
      back_to_dialing();
      break;
    case "loaded_first_time_log":
      loaded_first_time_log();
      break;
    case "update_ui_open_call_transfer":
      open_call_transfer();
      break;
    case "update_ui_open_add_call_transfer":
      open_add_call_transfer();
      break;
    case "delete_dialer_list":
      delete_dialer_list();
      break;
    case "auto_dialer_list":
      auto_dialer_list();
      break;
    case "add_dialer_list":
      add_dialer_list();
      break;
    case "contact_form":
      contact_form();
      break;
    case "keyboard_shortcuts":
      keyboard_shortcuts();
      break;
    case "mute_call":
      mute_call();
      break;
    case "unmute_call":
      unmute_call();
      break;
    case "unpause_auto_dial":
      unpause_auto_dial();
      break;
    case "pause_auto_dial":
      pause_auto_dial();
      break;
    case "get_spam_numbers":
      get_spam_numbers();
      break;
    case "activation_page":
      update_ui("activation_page");
      break;
    case "update_ui_presence_status":
      update_ui("presence_status");
      break;
    case "get_enterprise_status":
      get_enterprise_status();
      break;
    case "update_ui_ready":
      state = "ready";
      update_ui("ready");
      break;
    case "update_ui_call_transfer":
      update_ui("call_transfer");
      break;
    case "register_client":
      chrome.storage.local.get(
        ["sid", "authtoken", "identity"],
        function (localStorage) {
          register_client(
            localStorage["sid"],
            localStorage["authtoken"],
            localStorage["identity"]
          );
        }
      );
      break;
    case "update_client_name":
      chrome.storage.local.get(["identity"], function (localStorage) {
        update_client_name(localStorage["identity"]);
      });
      break;
    case "selected_client":
      selected_client();
      break;
    case "help_video_topic":
      help_video_topic();
      break;
    case "open_dialer_page":
      open_dialer_page();
      break;
    case "update_ui_current_state":
      update_ui(state);
      break;
    case "update_ui_unregistered":
      update_ui("unregistered");
      break;
    case "update_ui_license_expired":
      update_ui("license_expired");
      break;
    case "update_ui_new_template":
      update_ui("new_template");
      break;
    case "update_ui_show_msg":
      update_ui("show_msg");
      break;
    case "update_ui_create_msg":
      update_ui("create_msg");
      break;
    case "update_ui_open_crm_settings":
      update_ui("open_crm_settings");
      break;
    case "update_ui_open_crm_settings":
      update_ui("open_crm_settings");
      break;
    case "open_general_settings":
      open_general_settings();
      break;
    case "update_ui_open_voicemail_settings":
      update_ui("open_voicemail_settings");
      break;
    case "update_ui_reset_confirmation":
      update_ui("reset_confirmation");
      break;
    case "getLicense":
      console.log("getLicense switch");
      getLicense();
      break;
    case "reset_app":
      reset_app();
      break;
    case "set_state_page":
      set_state_page();
      break;
    case "skip_callback_general":
      skip_callback_general();
      break;
    case "set_sms_url":
      set_sms_url();
      break;
    case "update_ui_open_advanced_settings":
      update_ui("open_advanced_settings");
      break;
    case "update_ui_add_new_voicedrop":
      update_ui("add_new_voicedrop");
      break;
    case "get_payment":
      get_payment();
      break;
    case "new_voice_mail_record":
      new_voice_mail_record();
      break;
    case "new_voice_mail_record_vm":
      new_voice_mail_record_vm();
      break;
    case "new_voice_mail_record_vm_custom":
      new_voice_mail_record_vm_custom();
      break;
    case "stop_voice_mail_record":
      stop_voice_mail_record();
      break;
    case "open_feedback":
      open_feedback();
      break;
    case "update_templates":
      update_templates();
      break;
    case "update_ui_advanced_settings":
      update_ui("advanced_settings");
      break;
    case "update_ui_change_number":
      update_ui("change_number");
      break;
    case "get_microphone_permission":
      get_microphone_permission();
      break;
    case "chrome_signIn":
      chrome_signIn();
      break;
    case "direct_cid":
      direct_cid();
      break;
    case "clear_settings_temp_variables":
      clear_settings_temp_variables();
      break;
    case "update_ui_settings":
      state = "settings";
      update_ui("settings");
      break;
    case "update_ui_ask_general":
      state = "settings";
      update_ui("ask_general");
      break;
    case "get_last_call_number":
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) =>
          client.postMessage({
            type: "last_call_number",
            last_call_number: Last_call_number,
          })
        );
      });
      break;
    case "alert_sms_enable":
      console.log("alert sms enable");
      alert_inbox_sms();
      chrome.alarms.create("alert_inbox_sms", { periodInMinutes: 5 });
      break;
    case "alert_sms_disable":
      console.log("alert sms disable");
      chrome.alarms.clear("alert_inbox_sms");
      break;
    case "alert_vm_enable":
      console.log("alert vm enable");
      alert_vm();
      chrome.alarms.create("alert_vm", { periodInMinutes: 5 });
    case "alert_vm_disable":
      console.log("alert vm disable");
      chrome.alarms.clear("alert_vm");
      break;
    case "import_template":
      import_template("from_settings");
      break;
  }
});
self.addEventListener("message", (event) => {
  event_data = JSON.parse(event.data);
  console.log(event);
  switch (event_data["type"]) {
    case "update_user_action":
      update_user_action(event_data.param1, event_data.param2);
      break;
    case "sendAnalyticsUsage":
      sendAnalyticsUsage(event_data.param);
      break;
    case "save_crm_to_database":
      save_crm_to_database(
        event_data.crm_type,
        event_data.domain_url,
        event_data.first_param,
        event_data.second_param,
        event_data.third_param,
        event_data.fourth_param,
        event_data.update_or_set
      );
      break;
    case "purchase_number":
      purchase_number(event_data.select_pur_num);
      break;
    case "get_avail_numbers_list":
      get_avail_numbers_list(event_data.area_code);
      break;
    case "hangup_transcall":
      hangup_transcall(event_data.trans_sid);
      break;
    case "call":
      call(event_data.to_phone_number, event_data.from_user);
      break;
    case "submit_feedback":
      submit_feedback(event_data.feedback, event_data.email);
      break;
    case "check_call_hit":
      check_call_hit(event_data.number, event_data.open_crm);
      break;
    case "play_voice_mail_function":
      play_voice_mail_function(event_data.param);
      break;
    case "expiry_buttons":
      expiry_buttons(event_data.id);
      break;
    case "live_support":
      live_support(event_data.id);
      break;
    case "delete_trans_call_item":
      delete_trans_call_item(event_data.param);
      break;
    case "delete_dialer_item":
      delete_dialer_item(event_data.param);
      break;
    case "remove_spam_number":
      remove_spam_number(event_data.param);
      break;
    case "add_number_spam":
      add_number_spam(event_data.number);
      break;
    case "set_voice_url":
      set_voice_url(event_data.number, event_data.state);
      break;
    case "get_body":
      // var text = get_body(event_data.param);
      // console.log(text);
      return "hellpo test";
      break;
    case "save_template":
      save_template(event_data.param);
      break;
    case "delete_template":
      delete_template(event_data.param);
      break;
    case "help_open":
      help_open(event_data.param);
      break;
    case "delete_vm":
      delete_vm(event_data.param);
      break;
    case "change_audio_src":
      change_audio_src(event_data.param1, event_data.param2, event_data.param3);
      break;
    case "save_forward_number":
      save_forward_number(event_data.param);
      break;
    case "save_call_transfer_number":
      save_call_transfer_number(event_data.param);
      break;
    case "save_greeting_url":
      save_greeting_url(event_data.param);
      break;
    case "get_help":
      get_help(event_data.param);
      break;
    case "short_cut_call":
      short_cut_call(event_data.number);
      break;
    case "submit_call_transfer":
      submit_call_transfer(event_data.number, event_data.param);
      break;
    case "update_general":
      update_general(
        event_data.checked,
        event_data.enable_msg,
        event_data.enable_vm,
        event_data.vm_greeting,
        event_data.click_to_call,
        event_data.click_to_sms,
        event_data.ask_user,
        event_data.update_or_set
      );
      break;
    case "Enable_callforward":
      Enable_callforward(event_data.checked);
      break;
    case "Enable_vm":
      Enable_vm(event_data.checked, event_data.update);
      break;
    case "record_vm":
      record_vm(event_data.checked);
      break;
    case "record_vm_custom":
      record_vm_custom(event_data.checked);
      break;
    case "register_user_activate_code":
      register_user_activate_code(event_data.activate_user_code);
      break;
    case "save_credentials":
      save_credentials(event_data.sid, event_data.token);
      break;
    case "register_client":
      register_client(event_data.sid, event_data.token, event_data.client);
      break;
    case "import_template":
      import_template(event_data.param);
      break;
    case "send_msg":
      send_msg(
        event_data.to_number,
        event_data.body,
        event_data.from,
        event_data.time
      );
      break;
    case "open_single_msg":
      open_single_msg(event_data.number);
      break;
    case "send_Digits":
      send_Digits(event_data.key);
      break;
    case "temp_dial_num":
      temp_dial_num = event_data.value;
      break;
    case "temp_domain_url":
      temp_domain_url = event_data.value;
      break;
    case "temp_notes_url":
      temp_notes_url = event_data.value;
      break;
    case "temp_callback_url":
      temp_callback_url = event_data.value;
      break;
    case "temp_api_key_13":
      temp_api_key_13 = event_data.value;
      break;
    case "temp_monday_domain":
      temp_monday_domain = event_data.value;
      break;
    case "temp_api_key_12":
      temp_api_key_12 = event_data.value;
      break;
    case "temp_pipedrive_domain":
      temp_pipedrive_domain = event_data.value;
      break;
    case "temp_api_key_11":
      temp_api_key_11 = event_data.value;
      break;
    case "temp_followupboss_domain":
      temp_followupboss_domain = event_data.value;
      break;
    case "temp_zendesk_password":
      temp_zendesk_password = event_data.value;
      break;
    case "temp_zendesk_email":
      temp_zendesk_email = event_data.value;
      break;
    case "temp_zendesk_name":
      temp_zendesk_name = event_data.value;
      break;
    case "temp_podio_app_id":
      temp_podio_app_id = event_data.value;
      break;
    case "temp_api_key_8":
      temp_api_key_8 = event_data.value;
      break;
    case "temp_freshsales_domain_name":
      temp_freshsales_domain_name = event_data.value;
      break;
    case "temp_sugar_psw":
      temp_sugar_psw = event_data.value;
      break;
    case "temp_sugar_uname":
      temp_sugar_uname = event_data.value;
      break;
    case "temp_sugar_domain_name":
      temp_sugar_domain_name = event_data.value;
      break;
    case "temp_dynamic_app_id":
      temp_dynamic_app_id = event_data.value;
      break;
    case "temp_dynamic_domain_name":
      temp_dynamic_domain_name = event_data.value;
      break;
    case "temp_zoho_org_id":
      temp_zoho_org_id = event_data.value;
      break;
    case "temp_zoho_protocol":
      temp_zoho_protocol = event_data.value;
      break;
    case "temp_api_key_3":
      temp_api_key_3 = event_data.value;
      break;
    case "temp_api_key_2_key":
      temp_api_key_2_key = event_data.value;
      break;
    case "temp_api_key_2_usr":
      temp_api_key_2_usr = event_data.value;
      break;
    case "temp_agile_domain":
      temp_agile_domain = event_data.value;
      break;
    case "temp_api_key_1":
      temp_api_key_1 = event_data.value;
      break;
    case "temp_client":
      temp_client = event_data.value;
      break;
    case "temp_token":
      temp_token = event_data.value;
      break;
    case "temp_sid":
      temp_sid = event_data.value;
      break;
    case "store_key_shortcut":
      store_key_shortcut(event_data.key_value, event_data.key_id);
      break;
    case "get_enterprise_activation":
      get_enterprise_activation(event_data.activate_code);
      break;
    case "added_dialer_list":
      console.log("dial_numbers", event_data.dial_numbers);
      added_dialer_list(event_data.dial_numbers);
      break;
    case "auto_dialer_list":
      auto_dialer_list(event_data.get_dial_num_url);
      break;

    case "auto_dial_loop_url":
      auto_dial_loop_url(event_data.auto_dial_loop_url);
      break;
    case "support_email":
      support_email(event_data.email);
      break;
  }
});
// function window_open_first(url) {
//   self.clients.matchAll().then((clients) => {
//     clients.forEach((client) =>
//       client.postMessage({ type: "window_open", url: url })
//     );
//   });
// }
function window_open(url) {
  // chrome.storage.local.get(["call_tab_id"], function (localStorage) {
  //   chrome.tabs.sendMessage(localStorage["call_tab_id"], {
  //     message: "window_open",
  //     url: url,
  //   });
  // });
  self.clients.matchAll().then((clients) => {
    if (clients.length > 0) {
      clients.forEach((client) =>
        client.postMessage({ type: "window_open", url: url })
      );
    } else {
      chrome.tabs.create({ url: url }, function(tab) {
        if (chrome.runtime.lastError) {
          console.error("Error creating tab:", chrome.runtime.lastError.message);
        } else {
          console.log("Tab created successfully:", tab);
        }
      });
    }  
  });

  // chrome.runtime.sendMessage({
  //   message: "window_open",
  //   url: url,
  // });
}
// function check_tab() {
//   chrome.storage.local.get(
//     ["twiliocallislicensed", "dialer_token"],
//     function (localStorage) {
//       if (
//         (localStorage["twiliocallislicensed"] == true ||
//           localStorage["twiliocallislicensed"] == "true") &&
//         localStorage["dialer_token"] != undefined
//       ) {
//         flag = 0;
//         chrome.tabs.query({ currentWindow: true }, function (tabs) {
//           console.log(
//             "license_expired is not ",
//             localStorage["twiliocallislicensed"],
//             state,
//             tabs.length
//           );
//           if (tabs.length > 0) {
//             tabs.forEach(function (tab) {
//               linkurl = tab.url;
//               linkid = tab.index;
//               console.log("linkurl", linkurl, tab.id);
//               if (
//                 linkurl != undefined &&
//                 linkurl.indexOf("localhost/dialer/for_chrome.php") > -1
//               ) {
//                 flag = 1;
//                 chrome.storage.local.set({ call_tab_id: tab.id });
//                 console.log("sending token_response message", tab.id);
//               }
//             });
//             if (flag == 0) {
//               console.log("flag--------------------------", flag);
//               window_open_first(
//                 "http://localhost:3000/dialer/for_chrome.php?token=" +
//                   encodeURIComponent(localStorage["dialer_token"])
//               );
//               setTimeout(function () {
//                 check_tab();
//               }, 2500);
//             }
//             console.log("before query");
//           }
//         });
//       }
//     }
//   );
// }

// check presence status every hour

function get_presence_status() {
  chrome.storage.local.get(
    ["presence_status", "activate_code"],
    async (res) => {
      if (res.activate_code) {
        const response = await fetch(
          `${base_url}get_presence_status.php?activation_code=${res.activate_code}`
        );
        const jsonData = await response.json();
        const result = jsonData[0].enable_sync == "YES" ? "true" : "false";
        chrome.storage.local.set({ presence_status: result }, function (e) {
          console.log("presence fetched and saved");
        });
      }
    }
  );
}

setTimeout(function () {
  get_presence_status();
  setInterval(get_presence_status, 60 * 60 * 1000);
}, 0);


function emial_notdelete(){
  chrome.storage.local.get(function (localStorage) {
    chrome.storage.local.get(function (localStorage) {
      if(localStorage["usr_email"]==undefined){
        get_user_email();
      }
      fetch(get_emial_notdelete, {
        method: "POST",
        body: JSON.stringify({ email: localStorage["usr_email"] }),
      }).then(function (result) {
        result = JSON.parse(result);
        console.log("result", result);
      });
    });
  });
}

function remove_spam_number(spamnumber) {
  chrome.storage.local.get(function (localStorage) {
    fetch(remove_spam_number_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        "spamnumber": spamnumber, 
        "number": localStorage["twilio_number"] 
      }),
    })
    .then(response => response.json())  // Parse JSON response
    .then(data => {
      console.log("response", data);
      if (data === "UPDATED") {
        show_view("log_div_green");
        update_log("log_green", "Successfully unblocked");
        chrome.alarms.create("hide_view_log_div_gr", {
          when: Date.now() + 1000,
        });
      } else {
        notify_user("log_div", "log", "Failed to unblock due to an error");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      notify_user("log_div", "log", "Failed to unblock due to an error");
    });
  });
}

function add_number_spam(spamnumber){
  chrome.storage.local.get(function (localStorage) {
    fetch(add_spam_number_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        "spamnumber": spamnumber, 
        "number": localStorage["twilio_number"] 
      }),
    })
    .then(response => response.json())  // Parse JSON response
    .then(data => {
      console.log("response", data);
      if (data === "INSERTED") {
        show_view("log_div_green");
        update_log("log_green", "Successfully blocked");
        chrome.alarms.create("hide_view_log_div_gr", {
          when: Date.now() + 1000,
        });
      } else if(data==="BLOCKED"){
        show_view("log_div_green");
        update_log("log_green", "Already blocked");
        chrome.alarms.create("hide_view_log_div_gr", {
          when: Date.now() + 1000,
        });
      } 
      else{
        notify_user("log_div", "log", "Failed to block due to an error");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      notify_user("log_div", "log", "Failed to block due to an error");
    });
  });
}
