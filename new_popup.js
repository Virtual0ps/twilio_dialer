$(document).ready(function () {
  console.log("popup.js loaded");
  // if (!localStorage.hasOwnProperty("permission")) {
  //     window.open('permission.html');
  // }
  document.querySelectorAll('.key').forEach(key => {
    key.addEventListener('mousedown', () => {
        key.classList.add('highlight');
    });
    
    key.addEventListener('mouseup', () => {
        key.classList.remove('highlight');
    });

    key.addEventListener('mouseleave', () => {
        key.classList.remove('highlight');
    });
  });


  document.addEventListener('keydown', (event) => {
    const key = document.querySelector(`.key[rel="${event.key}"]`);
    if (key) {
        key.classList.add('highlight');
    }
  });

  document.addEventListener('keyup', (event) => {
    const key = document.querySelector(`.key[rel="${event.key}"]`);
    if (key) {
        key.classList.remove('highlight');
    }
  });

  chrome.runtime.onMessage.addListener(function (request,sender) {
    switch (request.message) {
      case "reload_app":
        chrome.runtime.reload();
        break;
    
      default:
        break;
    }
    console.log("message recieved");
  });
  var key;

  navigator.serviceWorker
    .register("./new_bg.js")
    .then(function (registeration) {
      console.log("BackGround registered successfully");
    })
    .catch(function (err) {
      console.log("err", err);
    });

  /***********************************adding listeners for dom click events*****************************/

  document
    .getElementById("btn_register_client")
    .addEventListener("click", register_client);
  document
    .getElementById("btn_select_num")
    .addEventListener("click", set_voice_url);
  document.getElementById("btn_set_url").addEventListener("click", set_crm);
  document
    .getElementById("btn_skip_url")
    .addEventListener("click", skip_callback_url);
  document
    .getElementById("btn_set_general")
    .addEventListener("click", set_general);
  document
    .getElementById("btn_skip_general")
    .addEventListener("click", skip_callback_general);
  document
    .getElementById("sms_on_set")
    .addEventListener("click", set_disable_sms);
  document
    .getElementById("sms_off_set")
    .addEventListener("click", set_enable_sms);
  document
    .getElementById("vm_on_set")
    .addEventListener("click", set_disable_vm);
  document
    .getElementById("vm_off_set")
    .addEventListener("click", set_enable_vm);
  document.getElementById("sms_on").addEventListener("click", disable_sms);
  document.getElementById("sms_off").addEventListener("click", enable_sms);
  document
    .getElementById("sms_custom_on")
    .addEventListener("click", disable_custom_sms);
  document
    .getElementById("sms_custom_off")
    .addEventListener("click", enable_custom_sms);
  document.getElementById("vm_on").addEventListener("click", disable_vm);
  document.getElementById("vm_off").addEventListener("click", enable_vm);
  document
    .getElementById("vm_custom_on")
    .addEventListener("click", disable_custom_vm);
  document
    .getElementById("vm_custom_off")
    .addEventListener("click", enable_custom_vm);
  document.getElementById("greeting_on").addEventListener("click",enable_recording);
  document.getElementById("recording_on").addEventListener("click",disable_recording);
  document.getElementById("greeting_on_custom").addEventListener("click",enable_recording_custom);
  document.getElementById("recording_on_custom").addEventListener("click",disable_recording_custom);
  document
    .getElementById("callforward_on")
    .addEventListener("click", disable_callforward);
  document
    .getElementById("callforward_off")
    .addEventListener("click", enable_callforward);
  document
    .getElementById("callforward_custom_on")
    .addEventListener("click", disable_custom_callforward);
  document
    .getElementById("callforward_custom_off")
    .addEventListener("click", enable_custom_callforward);
  document
    .getElementById("hit_on_ring_disable")
    .addEventListener("click", hit_on_ring_enable);
  document
    .getElementById("hit_on_ring_enable")
    .addEventListener("click", hit_on_ring_disable);
  document
    .getElementById("hit_on_ring_disable_custom")
    .addEventListener("click", hit_on_ring_enable_custom);
  document
    .getElementById("hit_on_ring_enable_custom")
    .addEventListener("click", hit_on_ring_disable_custom);
  document
    .getElementById("alert_sms_disable_custom")
    .addEventListener("click", alert_sms_enable_custom);
  document
    .getElementById("alert_sms_enable_custom")
    .addEventListener("click", alert_sms_disable_custom);
  document
    .getElementById("alert_vm_disable_custom")
    .addEventListener("click", alert_vm_enable_custom);
  document
    .getElementById("alert_vm_enable_custom")
    .addEventListener("click", alert_vm_disable_custom);
  document
    .getElementById("crm_write_notes_enable")
    .addEventListener("click", crm_write_notes_disable);
  document
    .getElementById("crm_write_notes_disable")
    .addEventListener("click", crm_write_notes_enable);
  document
    .getElementById("hit_on_ring_disable_set")
    .addEventListener("click", set_hit_on_ring_enable);
  document
    .getElementById("hit_on_ring_enable_set")
    .addEventListener("click", set_hit_on_ring_disable);
  document
    .getElementById("called_num_disable")
    .addEventListener("click", called_num_enable);
  document
    .getElementById("called_num_enable")
    .addEventListener("click", called_num_disable);
  // document.getElementById("record_call_enable").addEventListener("click", record_call_disable);
  // document.getElementById("record_call_disable").addEventListener("click", record_call_enable);
  document
    .getElementById("called_custom_num_disable")
    .addEventListener("click", called_custom_num_enable);
  document
    .getElementById("called_custom_num_enable")
    .addEventListener("click", called_custom_num_disable);
  document
    .getElementById("alert_sms_disable")
    .addEventListener("click", alert_sms_enable);
  document
    .getElementById("alert_sms_enable")
    .addEventListener("click", alert_sms_disable);
  document
    .getElementById("alert_vm_disable")
    .addEventListener("click", alert_vm_enable);
  document
    .getElementById("alert_vm_enable")
    .addEventListener("click", alert_vm_disable);

  // document.getElementById("call_transfer_enable").addEventListener("click", call_transfer_disable);
  // document.getElementById("call_transfer_disable").addEventListener("click", call_transfer_enable);
  document
    .getElementById("bottom_button_settings")
    .addEventListener("click", update_settings);
  document
    .getElementById("bottom_button_home")
    .addEventListener("click", back_settings);
  document
    .getElementById("bottom_button_vm")
    .addEventListener("click", IN_voicemails);
  document
    .getElementById("bottom_button_inbox")
    .addEventListener("click", go_inbox);
  document
    .getElementById("bottom_button_log")
    .addEventListener("click", get_call_log);
  document
    .getElementById("btn_make_call")
    .addEventListener("click", start_call);
  document.getElementById("btn_cut_call").addEventListener("click", hangup);
  document
    .getElementById("create_msg")
    .addEventListener("click", update_ui_to_create_msg);
  document
    .getElementById("back_to_inbox")
    .addEventListener("click", back_to_inbox);
  document
    .getElementById("back_to_left_inbox")
    .addEventListener("click", back_to_inbox);
  document
    .getElementById("save_newMsg_template")
    .addEventListener("click", save_seperate_template);
  document
    .getElementById("save_template")
    .addEventListener("click", save_template);
  document
    .getElementById("dropbtn_newMsg")
    .addEventListener("click", dropbtn_write_msg);
  document.getElementById("send_msg").addEventListener("click", send_msg);
  document
    .getElementById("send_seperate_msg")
    .addEventListener("click", send_seperate_msg);
  document
    .getElementById("refresh_inbox")
    .addEventListener("click", refresh_inbox);
  document
    .getElementById("refresh_vm_inbox")
    .addEventListener("click", refresh_vm_inbox);
  document.getElementById("dropbtn").addEventListener("click", dropbtn);
  document
    .getElementById("back_to_left_sms")
    .addEventListener("click", back_to_sms);
  document
    .getElementById("back_to_left_write_msg")
    .addEventListener("click", back_to_write_msg);
  document
    .getElementById("bottom_button_voicemail")
    .addEventListener("click", open_voicemail_settings);
  document
    .getElementById("bottom_button_voicemail_custom")
    .addEventListener("click", open_voicemail_settings);
  document
    .getElementById("bottom_button_crm")
    .addEventListener("click", open_crm_settings);
  document
    .getElementById("bottom_button_crm_custom")
    .addEventListener("click", open_crm_settings);
  document
    .getElementById("back_to_advanced_settings")
    .addEventListener("click", open_advanced_settings);
  document
    .getElementById("back_to_setting")
    .addEventListener("click", open_general_settings);
  document
    .getElementById("bottom_button_key")
    .addEventListener("click", keyboard_shortcuts);
  document
    .getElementById("bottom_button_key_custom")
    .addEventListener("click", keyboard_shortcuts);
  document
    .getElementById("bottom_button_reset")
    .addEventListener("click", Reset_confirmation);
  document
    .getElementById("bottom_button_reset_custom")
    .addEventListener("click", Reset_confirmation);
  document.getElementById("reset_app").addEventListener("click", reset_app);
  document
    .getElementById("bottom_button_help_setting")
    .addEventListener("click", get_help);
  document
    .getElementById("bottom_button_payment_setting")
    .addEventListener("click", get_payment);
  document
    .getElementById("bottom_button_help_setting_custom")
    .addEventListener("click", get_help);
  document
    .getElementById("bottom_button_help")
    .addEventListener("click", get_help);
  document
    .getElementById("bottom_button_help_activation_page")
    .addEventListener("click", get_help);
  document
    .getElementById("bottom_button_help_reg")
    .addEventListener("click", get_help_register);
  document
    .getElementById("bottom_button_help_purchase")
    .addEventListener("click", get_help_register);
  document
    .getElementById("bottom_button_help_exist_purchase")
    .addEventListener("click", get_help_register);
  document
    .getElementById("help_crm_topic")
    .addEventListener("click", help_crm_topic);
  document
    .getElementById("help_exten_topic")
    .addEventListener("click", help_exten_topic);
  document
    .getElementById("help_twilio_topic")
    .addEventListener("click", help_twilio_topic);
  document
    .getElementById("btn_need_help")
    .addEventListener("click", open_feedback);
  document
    .getElementById("back_to_helpsetting")
    .addEventListener("click", get_help);
  document
    .getElementById("back_to_help_setting")
    .addEventListener("click", get_help);
  document
    .getElementById("back_to_help_settings")
    .addEventListener("click", get_help);
  document
    .getElementById("back_help_settings")
    .addEventListener("click", get_help);
  document
    .getElementById("back_to_general_settings")
    .addEventListener("click", open_general_settings);
  document
    .getElementById("back_to_generals_setting_template")
    .addEventListener("click", open_general_settings);

  document
    .getElementById("add_voicedrop")
    .addEventListener("click", add_voicedrop_page);
  document.getElementById("btn").addEventListener("click", record_audio);
  document.getElementById("recording_btn").addEventListener("click", recording_btn_vm);
  document.getElementById("recording_btn_custom").addEventListener("click", recording_btn_vm_custom);
  document.getElementById("stop_recording_btn").addEventListener("click", stop_record_audio_vm);
  document.getElementById("stop_recording_btn_custom").addEventListener("click", stop_record_audio_vm_custom);
  document
    .getElementById("btn_stop")
    .addEventListener("click", stop_record_audio);
  document
    .getElementById("save_audio")
    .addEventListener("click", add_voice_mail_record);
  document
    .getElementById("update_cancel_vd")
    .addEventListener("click", update_cancel_vd);
  document
    .getElementById("back_to_vd_setting")
    .addEventListener("click", update_cancel_vd);
  document.getElementById("msg_to_call").addEventListener("click", call_number);
  document
    .getElementById("new_template")
    .addEventListener("click", open_new_template);
  document
    .getElementById("create_template")
    .addEventListener("click", create_template);
  document
    .getElementById("back_to_template")
    .addEventListener("click", open_templates_page);
  document
    .getElementById("open_crm_page")
    .addEventListener("click", open_crm_page);
  document.getElementById("update_crm").addEventListener("click", update_crm);
  document
    .getElementById("advanced_seeting")
    .addEventListener("click", open_advanced_settings);
  document
    .getElementById("back_to_generals_setting")
    .addEventListener("click", open_general_settings);
  document
    .getElementById("back_to_generals_setting_template")
    .addEventListener("click", open_general_settings);

  document
    .getElementById("bottom_button_change_number")
    .addEventListener("click", change_number);
  document
    .getElementById("bottom_button_change_number_custom")
    .addEventListener("click", change_number);
  document
    .getElementById("back_to_advanced_setting")
    .addEventListener("click", open_advanced_settings);
  document
    .getElementById("btn_change_num")
    .addEventListener("click", change_default_number);
  document.getElementById("btn_answer").addEventListener("click", takeCall);
  document.getElementById("btn_hangup").addEventListener("click", hangup);
  document
    .getElementById("dial_list")
    .addEventListener("click", auto_dialer_list);
  document
    .getElementById("back_to_dialing")
    .addEventListener("click", back_to_dialing);
  document
    .getElementById("open_nethram_page")
    .addEventListener("click", open_page);
  document
    .getElementById("allow_microphone")
    .addEventListener("click", request_permission);
  // Google auth removed: no sign-in button handler.
  document
    .getElementById("go_reniew")
    .addEventListener("click", expiry_buttons);
  document
    .getElementById("check_reniew")
    .addEventListener("click", expiry_buttons);
  document
    .getElementById("live_support")
    .addEventListener("click", live_support);
  document
    .getElementById("live_support4")
    .addEventListener("click", live_support);
  document
    .getElementById("live_support5")
    .addEventListener("click", live_support);
  document
    .getElementById("live_support2")
    .addEventListener("click", live_support);      
  document
    .getElementById("live_support3")
    .addEventListener("click", live_support);      
  document
    .getElementById("no_vd")
    .addEventListener("click", add_voicedrop_page);
  document
    .getElementById("cancel_feedback")
    .addEventListener("click", get_help);
  document
    .getElementById("submit_feedback")
    .addEventListener("click", submit_feedback);
  document.getElementById("cid_disable").addEventListener("click", cid_enable);
  document.getElementById("cid_enable").addEventListener("click", cid_disable);
  document.getElementById("cid_disable").addEventListener("click", cid_enable);
  document
    .getElementById("cid_inbound_enable")
    .addEventListener("click", cid_inbound_disable);
  document
    .getElementById("cid_inbound_disable")
    .addEventListener("click", cid_inbound_enable);
  document
    .getElementById("cid_inbound_enable_set")
    .addEventListener("click", cid_inbound_disable_set);
  document
    .getElementById("cid_inbound_disable_set")
    .addEventListener("click", cid_inbound_enable_set);
  document
    .getElementById("delete_auto_dial")
    .addEventListener("click", delete_dialer_list);
  document
    .getElementById("add_dialer_list")
    .addEventListener("click", add_dialer_list);
  document
    .getElementById("submit_dial_num")
    .addEventListener("click", adding_dial_numbers);
  document
    .getElementById("cancel_add_dial")
    .addEventListener("click", back_to_auto_dial);
  document
    .getElementById("back_to_auto_dial")
    .addEventListener("click", back_to_auto_dial);
  document.getElementById("direct_cid").addEventListener("click", direct_cid);
  document
    .getElementById("contact_form")
    .addEventListener("click", contact_form);
  document
    .getElementById("back_to_advancedSettings_number")
    .addEventListener("click", open_advanced_settings_state);
  document.getElementById("back_to_advancedSettings_spam")
    .addEventListener("click", open_advanced_settings_state);
  // document.getElementById("back_to_advancedSettings")
  //   .addEventListener("click", open_advanced_settings_state);
  document
    .getElementById("back_to_ad_Setting")
    .addEventListener("click", open_advanced_settings_state);
  document.getElementById("call_mute").addEventListener("click", mute_call);
  document.getElementById("call_unmute").addEventListener("click", unmute_call);
  document
    .getElementById("pause_auto_dial")
    .addEventListener("click", pause_auto_dial);
  document
    .getElementById("unpause_auto_dial")
    .addEventListener("click", unpause_auto_dial);
  document
    .getElementById("go_enterprise")
    .addEventListener("click", go_enterprise);
  document
    .getElementById("btn_activate_user")
    .addEventListener("click", activate_user);
  document
    .getElementById("btn_select_cli")
    .addEventListener("click", select_client);
  document
    .getElementById("back_to_register_page")
    .addEventListener("click", register_page);
  document
    .getElementById("back_to_registerPage")
    .addEventListener("click", register_page);
  document
    .getElementById("go_enterprise_act")
    .addEventListener("click", go_enterprise);
  document
    .getElementById("go_enterprise_action")
    .addEventListener("click", go_enterprise);
  document
    .getElementById("btn_enterprise_login")
    .addEventListener("click", get_enterprise);
  document
    .getElementById("enterprise_status")
    .addEventListener("click", enterprise_status);
  document
    .getElementById("back_to_ready")
    .addEventListener("click", get_ready_page);
  document
    .getElementById("open_dialer_page")
    .addEventListener("click", open_dialer_page);
  document
    .getElementById("help_video_topic")
    .addEventListener("click", help_video_topic);
  document
    .getElementById("back_to_helPSettings")
    .addEventListener("click", get_help);
  document
    .getElementById("continue_signin")
    .addEventListener("click", expiry_buttons);
  document
    .getElementById("call_transfer_btn")
    .addEventListener("click", open_call_transfer);
  document
    .getElementById("bottom_button_transfer")
    .addEventListener("click", open_call_transfer);
  // document.getElementById("add_trans_call_num").addEventListener("click", open_add_call_transfer);
  document
    .getElementById("back_to_call_transfer")
    .addEventListener("click", open_call_transfer);
  document
    .getElementById("cancel_call_transfer")
    .addEventListener("click", open_call_transfer);
  document
    .getElementById("submit_call_transfer")
    .addEventListener("click", submit_call_transfer);
  document
    .getElementById("add_trans_agent")
    .addEventListener("click", add_trans_agent);
  var signInVideo = document.getElementById("sign-in_video");
  if (signInVideo) signInVideo.addEventListener("click", open_sigin_video);
  var signInVideoGif = document.getElementById("sign-in_video_gif");
  if (signInVideoGif) signInVideoGif.addEventListener("click", open_sigin_video);
  var emailLiveSupport = document.getElementById("email_live_support");
  if (emailLiveSupport)
    emailLiveSupport.addEventListener("click", support_email);
  document
    .getElementById("start_auto_dial")
    .addEventListener("click", start_auto_dial);
  document
    .getElementById("btn_submit_area_code")
    .addEventListener("click", create_subaccount);
  document
    .getElementById("btn_select_pur_num")
    .addEventListener("click", purchase_number);
  document
    .getElementById("btn_submit_cli")
    .addEventListener("click", set_client_name);
  document
    .getElementById("more_license")
    .addEventListener("click", more_license);
  document
    .getElementById("set_templates")
    .addEventListener("click", open_templates_page);
  document
    .getElementById("set_templates_custom")
    .addEventListener("click", open_custom_templates_page);
  document.getElementById("get_spam_numbers")
    .addEventListener("click", get_spam_numbers);
  document.getElementById("get_spam_numbers_custom")
    .addEventListener("click", get_spam_numbers);


  /***********************************update value to text boxes with temp values*****************************/

  navigator.serviceWorker.ready.then(function (swRegistration) {
    var result = swRegistration.sync.register("get_temp_values");
  });
  var connection;
  var temp_activate_code;
  navigator.serviceWorker.addEventListener("message", (event) => {
    switch (event.data.type) {
      case "get_temp_values":
        console.log("get_temp_values", event.data);
        document.getElementById("sid").value = event.data.temp_sid;
        document.getElementById("token").value = event.data.temp_token;
        document.getElementById("register_sid").value = event.data.temp_sid;
        document.getElementById("register_token").value = event.data.temp_token;
        document.getElementById("client_name").value = event.data.temp_client;
        document.getElementById("api_key_1").value = event.data.temp_api_key_1;
        document.getElementById("api_key_1_set").value =
          event.data.temp_api_key_1;
        document.getElementById("agile_domain").value =
          event.data.temp_agile_domain;
        document.getElementById("agile_domain_set").value =
          event.data.temp_agile_domain;
        document.getElementById("api_key_2_usr").value =
          event.data.temp_api_key_2_usr;
        document.getElementById("api_key_2_usr_set").value =
          event.data.temp_api_key_2_usr;
        document.getElementById("api_key_2_key").value =
          event.data.temp_api_key_2_key;
        document.getElementById("api_key_2_key_set").value =
          event.data.temp_api_key_2_key;
        document.getElementById("api_key_3").value = event.data.temp_api_key_3;
        document.getElementById("api_key_3_set").value =
          event.data.temp_api_key_3;
        document.getElementById("callback_url").value =
          event.data.temp_callback_url;
        document.getElementById("callback_url_set").value =
          event.data.temp_callback_url;
        document.getElementById("domain_url").value =
          event.data.temp_domain_url;
        document.getElementById("domain_url_set").value =
          event.data.temp_domain_url;
        chrome.storage.local.get(["notes_url"], function (localStorage) {
          document.getElementById("notes_url").value = localStorage["notes_url"]
            ? localStorage["notes_url"]
            : "";
          document.getElementById("notes_url_set").value = localStorage[
            "notes_url"
          ]
            ? localStorage["notes_url"]
            : "";
        });
        document.getElementById("zoho_portal_name_set").value =
          event.data.temp_zoho_protocol;
        document.getElementById("zoho_org_id_set").value =
          event.data.temp_zoho_org_id;
        document.getElementById("dynamic_domain_name_set").value =
          event.data.temp_dynamic_domain_name;
        document.getElementById("dynamic_app_id_set").value =
          event.data.temp_dynamic_app_id;
        document.getElementById("sugar_domain_name_set").value =
          event.data.temp_sugar_domain_name;
        document.getElementById("sugar_uname_set").value =
          event.data.temp_sugar_uname;
        document.getElementById("sugar_psw_set").value =
          event.data.temp_sugar_psw;
        document.getElementById("zoho_portal_name").value =
          event.data.temp_zoho_protocol;
        document.getElementById("zoho_org_id").value =
          event.data.temp_zoho_org_id;
        document.getElementById("dynamic_domain_name").value =
          event.data.temp_dynamic_domain_name;
        document.getElementById("dynamic_app_id").value =
          event.data.temp_dynamic_app_id;
        document.getElementById("sugar_domain_name").value =
          event.data.temp_sugar_domain_name;
        document.getElementById("sugar_uname").value =
          event.data.temp_sugar_uname;
        document.getElementById("sugar_psw").value = event.data.temp_sugar_psw;
        document.getElementById("freshsales_domain_name_set").value =
          event.data.temp_freshsales_domain_name;
        document.getElementById("api_key_8_set").value =
          event.data.temp_api_key_8;
        document.getElementById("freshsales_domain_name").value =
          event.data.temp_freshsales_domain_name;
        document.getElementById("api_key_8").value = event.data.temp_api_key_8;
        document.getElementById("podio_app_id").value =
          event.data.temp_podio_app_id;
        document.getElementById("podio_app_id_set").value =
          event.data.temp_podio_app_id;
        document.getElementById("zendesk_name").value =
          event.data.temp_zendesk_name;
        document.getElementById("zendesk_name_set").value =
          event.data.temp_zendesk_name;
        document.getElementById("zendesk_email_set").value =
          event.data.temp_zendesk_email;
        document.getElementById("zendesk_email").value =
          event.data.temp_zendesk_email;
        document.getElementById("zendesk_password").value =
          event.data.temp_zendesk_password;
        document.getElementById("zendesk_password_set").value =
          event.data.temp_zendesk_password;
        document.getElementById("followupboss_domain_name_set").value =
          event.data.temp_followupboss_domain;
        document.getElementById("followupboss_domain_name").value =
          event.data.temp_followupboss_domain;
        document.getElementById("pipedrive_domain_name_set").value =
          event.data.temp_pipedrive_domain;
        document.getElementById("pipedrive_domain_name").value =
          event.data.temp_pipedrive_domain;
        document.getElementById("api_key_11_set").value =
          event.data.temp_api_key_11;
        document.getElementById("api_key_11").value =
          event.data.temp_api_key_11;
        document.getElementById("api_key_12_set").value =
          event.data.temp_api_key_12;
        document.getElementById("api_key_12").value =
          event.data.temp_api_key_12;
        document.getElementById("monday_domain_name_set").value =
          event.data.temp_monday_domain;
        document.getElementById("monday_domain_name").value =
          event.data.temp_monday_domain;
        document.getElementById("api_key_13_set").value =
          event.data.temp_api_key_13;
        document.getElementById("api_key_13").value =
          event.data.temp_api_key_13;
        var temp_array = event.data.temp_array;
        console.log("temp_array", temp_array);
        connection = connection;
        temp_activate_code = temp_activate_code;
        break;
      case "get_temp_array":
        temp_array = event.data.temp_array;
        break;
      case "last_call_number":
        // console.log("last_call_number",event.data.last_call_number);
        document.getElementById("phone_number").value =
          event.data.last_call_number;
        break;
      case "set_connection":
        connection = connection;
        break;
      case "temp_activate_code":
        temp_activate_code = temp_activate_code;
        break;
      case "show_view":
        show_view(event.data.view_id);
        break;
      case "hide_view":
        hide_view(event.data.view_id);
        break;
      case "change_audio_src":
        change_audio_src(
          event.data.param1,
          event.data.param2,
          event.data.param3
        );
        break;
      case "appendChild":
        appendChildSMS(
          event.data.id,
          event.data.show_timeline,
          event.data.className,
          event.data.msg_body
        );
        break;
      case "update_checkbox":
        update_checkbox(event.data.id, event.data.value);
        break;
      case "update_focus":
        update_focus(event.data.id);
        break;
      case "update_span":
        update_span(event.data.id, event.data.message);
        break;
      case "update_value":
        update_value(event.data.id, event.data.message);
        break;
      case "update_css":
        update_css(event.data.id, event.data.property, event.data.value);
        break;
      case "scroll_down":
        scroll_down(event.data.id);
        break;
      case "update_log":
        update_span(event.data.id, event.data.message);
        break;
      case "append_list":
        append_list(event.data.id, event.data.list);
        break;
      case "window_open":
        console.log("window open", event);
        window.open(event.data.url);
        break;
      case "window_atob":
        window.atob(event.data.str);
        break;
      case "window_btoa":
        window.btoa(event.data.str);
        break;
      case "initialiseTwilio":
        initialiseTwilio();
        break;
    }
  });

  var update_template = "";
  var update_json_name = "";
  var update_json_url = "";
  var timeoutId1 = 0;
  var timeinteval = 0;

  /*************************************************** Call background functions for add event listner ************************************************/
  function update_focus(id) {
    document.getElementById(id).focus();
  }
  function update_span(id, value) {
    console.log("update_span", id, value);
    document.getElementById(id).innerHTML = value;
  }
  function update_value(id, value) {
    console.log("update_value", id, value);
    document.getElementById(id).value = value;
  }
  function update_checkbox(id, value) {
    document.getElementById(id).checked = value;
  }
  function appendChildSMS(id, show_timeline, className, msg_body) {
    var iDiv = document.createElement("div");
    iDiv.className = className;
    var ispan = document.createElement("span");
    ispan.className = "msg_body";
    ispan.innerHTML = msg_body;
    ispan.style.whiteSpace = "initial";
    ispan.style.wordBreak = "break-word";
    ispan.style.textAlign = "right";
    var oDiv = document.createElement("div");
    oDiv.style.paddingLeft = "35px";
    var dDiv = document.createElement("div");
    if (show_timeline) {
      dDiv.className = "chat-box-single-line";
      dDiv.id = "Today";
      dabbr = document.createElement("abbr");
      dabbr.className = "timestamp";
      dabbr.innerHTML = "Today";
      dDiv.appendChild(dabbr);
    }
    lDiv = document.createElement("div");
    lDiv.className = "clear";
    iDiv.appendChild(ispan);
    oDiv.appendChild(iDiv);
    oDiv.appendChild(lDiv);
    console.log(oDiv);
    // appendChildToParent(id,oDiv);
    // document.getElementsByTagName('body')[0].appendChild(oDiv);
    // update_span(id,oDiv);
    var element = document.getElementById(id);
    element.appendChild(oDiv);
  }
  // function appendChildToParent(id,oDiv){

  // }
  function update_css(id, property, value) {}
  function scroll_down(id) {
    var element = document.getElementById(id);
    element.scrollTop = element.scrollHeight - element.clientHeight;
  }
  /*function update_log(id,message){
	console.log("update_log",id,message);
	document.getElementById(id).innerHTML = message;
}*/
  function append_list(id, list) {
    $("#" + id).html(list);
  }
  function back_to_inbox() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("back_to_inbox");
    });
  }
  function get_call_log() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("get_call_log");
    });
  }

  function auto_dialer_list() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("auto_dialer_list");
    });
  }
  function hangup() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("hangup");
    });
  }
  function takeCall() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("takeCall");
    });
  }
  function create_template() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("create_template");
    });
  }
  function help_twilio_topic() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("help_twilio_topic");
    });
  }
  function help_exten_topic() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("help_exten_topic");
    });
  }
  function help_crm_topic() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("help_crm_topic");
    });
  }
  function back_to_write_msg() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("back_to_write_msg");
    });
  }
  function back_to_sms() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("back_to_sms");
    });
  }
  function refresh_vm_inbox() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("refresh_vm_inbox");
    });
  }
  function refresh_inbox() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("refresh_inbox");
    });
  }
  function update_settings() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_settings");
    });
  }
  function back_settings() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("back_settings");
    });
  }
  function IN_voicemails() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("IN_voicemails");
    });
  }
  function go_inbox() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("go_inbox");
    });
  }
  function open_page() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("open_page");
    });
  }
  function back_to_dialing() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("back_to_dialing");
    });
  }
  function check_exist() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("loaded_first_time_log");
    });
  }
  function support_email() {
    var email = document.getElementById("support_email").value;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "support_email", email: email })
      );
    });
  }
  function start_auto_dial() {
    console.log(document.getElementById("start_auto_dial").innerHTML);
    if (
      document.getElementById("start_auto_dial").innerHTML == "Start auto dial"
    ) {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "auto_dial_loop_url",
            auto_dial_loop_url: "start",
          })
        );
      });
      document.getElementById("start_auto_dial").innerHTML = "Stop auto dial";
    } else {
      document.getElementById("start_auto_dial").innerHTML = "Start auto dial";
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "auto_dial_loop_url",
            auto_dial_loop_url: "stop",
          })
        );
      });
    }
  }
  function submit_call_transfer() {
    var trans_numbers = document.getElementById("add_trans_numbers").value;
    trans_numbers = trans_numbers.split("\n");
    console.log("trans_numbers", trans_numbers);
    if (localStorage.hasOwnProperty("call_transfer_item")) {
      var exist_trans_num = JSON.parse(localStorage["call_transfer_item"]);
    } else {
      var exist_trans_num = [];
    }
    all_trans_numbers = trans_numbers.concat(exist_trans_num);
    localStorage["call_transfer_item"] = JSON.stringify(all_trans_numbers);
    console.log("all_trans_numbers", all_trans_numbers, trans_numbers[0]);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "submit_call_transfer",
          number: trans_numbers[0],
        })
      );
    });
  }
  function open_call_transfer() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_open_call_transfer");
    });
  }
  function open_add_call_transfer() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register(
        "update_ui_open_add_call_transfer"
      );
    });
  }
  function delete_dialer_list() {
    console.log("delete_dialer_list");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("delete_dialer_list");
      var result = swRegistration.sync.register("auto_dialer_list");
      show_view("add_numbers");
    });
  }
  function add_dialer_list() {
    document.getElementById("add_dial_numbers").value = "";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("add_dialer_list");
    });
  }
  function adding_dial_numbers() {
    var dial_numbers = document.getElementById("add_dial_numbers").value;
    if (
      dial_numbers.indexOf("http://") > -1 ||
      dial_numbers.indexOf("https://") > -1 ||
      dial_numbers.indexOf("www.") > -1 ||
      dial_numbers.indexOf(".com") > -1
    ) {
      console.log("Url ", dial_numbers);
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "auto_dialer_list",
            get_dial_num_url: dial_numbers,
          })
        );
      });
    } else {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        if (dial_numbers != "" && dial_numbers != " ") {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "added_dialer_list",
              dial_numbers: dial_numbers,
            })
          );
          hide_view("add_numbers");
        } else {
          change_log(
            "log_div",
            "log",
            "Please add the numbers to <br> list to start Auto dial."
          );
        }
      });
    }
  }
  function back_to_auto_dial() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("auto_dialer_list");
    });
  }
  function contact_form() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("contact_form");
    });
  }
  function keyboard_shortcuts() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("keyboard_shortcuts");
    });
  }
  function mute_call() {
    console.log("mute_call");
    document.getElementById("call_unmute").style.display = "inline";
    document.getElementById("call_mute").style.display = "none";
    localStorage["call_mute"] = "true";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("mute_call");
    });
  }
  function unmute_call() {
    console.log("unmute_call");
    document.getElementById("call_unmute").style.display = "none";
    document.getElementById("call_mute").style.display = "inline";
    localStorage["call_mute"] = "false";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("unmute_call");
    });
  }

  function unpause_auto_dial() {
    document.getElementById("unpause_auto_dial").style.display = "none";
    document.getElementById("pause_auto_dial").style.display = "inline";
    chrome.storage.local.set({ pause_auto_dial: "false" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("unpause_auto_dial");
    });
  }

  function pause_auto_dial() {
    document.getElementById("pause_auto_dial").style.display = "none";
    document.getElementById("unpause_auto_dial").style.display = "inline";
    chrome.storage.local.set({ pause_auto_dial: "true" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("pause_auto_dial");
    });
  }
  function go_enterprise() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("activation_page");
    });
  }
  function get_enterprise() {
    var activate_code = document.getElementById("activate_code").value.trim();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "get_enterprise_activation",
          activate_code: activate_code,
        })
      );
    });
  }
  function enterprise_status() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_presence_status");
      var result = swRegistration.sync.register("get_enterprise_status");
    });
  }
  function get_ready_page() {
    if (connection != undefined && connection._status == "open") {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        var result = swRegistration.sync.register("update_ui_call_transfer");
      });
    } else {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        var result = swRegistration.sync.register("update_ui_ready");
      });
    }
  }
  function select_client() {
    chrome.storage.local.get(["twilio_number"], function (localStorage) {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        if (localStorage["twilio_number"] == "") {
          var result = swRegistration.sync.register("register_client");
        } else {
          var result = swRegistration.sync.register("update_client_name");
          var result = swRegistration.sync.register("selected_client");
        }
      });
    });
  }
  function help_video_topic() {
    console.log("help_video_topic");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("help_video_topic");
    });
  }
  function open_dialer_page() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("open_dialer_page");
    });
  }
  function register_page() {
    chrome.storage.local.get(
      ["already_exist", "twiliocallislicensed"],
      function (localStorage) {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          if (
            localStorage.hasOwnProperty("already_exist") &&
            (localStorage["already_exist"] == true ||
              localStorage["already_exist"] == "true")
          ) {
            swRegistration.sync.register("update_ui_current_state");
          } else if (localStorage["twiliocallislicensed"] == "true")
            swRegistration.sync.register("update_ui_unregistered");
          else swRegistration.sync.register("update_ui_license_expired");
        });
      }
    );
  }

  function add_trans_agent() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_presence_status");
    });
  }

  function open_sigin_video() {
    window.open("https://youtu.be/vjZ0MKN5ozg");
    /*navigator.serviceWorker.ready.then(function(swRegistration){
			var result = swRegistration.sync.register('open_sigin_video');
		});*/
  }
  function more_license() {
    chrome.storage.local.get(["usr_email"], function (localStorage) {
      window.open(
        "http://localhost:3000/twilio_call_ext_server/payment/?email=" +
          localStorage["usr_email"] +
          "&type=purchase"
      );
    });
  }
  function open_templates_page() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("import_template");
    });
  }
  function open_custom_templates_page() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("import_template");
    });
  }
  function get_spam_numbers() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("get_spam_numbers");
    });
  }
  /******************************************************* Check shortcut keys entered ************************************************/

  $(document).on("focusout", ".input_text", function (e) {
    console.log("this.value", this.value);
    var url = this.value;
    var id = this.id;
    if (
      ! isNaN(this.value) ||
      url.indexOf("http://") > -1 ||
      url.indexOf("https://") > -1 ||
      url.indexOf("www.") > -1 ||
      url.indexOf(".com") > -1 ||
      url.indexOf(".in") > -1 ||
      this.value ==""
    ) {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "store_key_shortcut",
            key_value: url,
            key_id: id,
          })
        );
      });
    } else {
      change_log(
        "log_div",
        "log",
        "Please enter a number to <br> dial or correct Url to call"
      );
      this.focus();
    }
  });
  $("#phone_number").focus();

  /******************************************************* OPen helpful videos ************************************************/
  $("#help_video").on("click", ".videos", function () {
    console.log(this.id);
    window.open(this.id);
  });

  /******************************************************* Show and hide passwords ************************************************/

  $(".text_sid").on("click", ".eye_open", function () {
    switch (this.id) {
      case "sugar_eye_open":
        document.getElementById("sugar_psw").type = "text";
        this.style.display = "none";
        document.getElementById("sugar_eye_close").style.display = "inline";
        break;
      case "sugar_eye_close":
        document.getElementById("sugar_psw").type = "password";
        this.style.display = "none";
        document.getElementById("sugar_eye_open").style.display = "inline";
        break;
      case "sugar_eye_open_set":
        document.getElementById("sugar_psw_set").type = "text";
        this.style.display = "none";
        document.getElementById("sugar_eye_close_set").style.display = "inline";
        break;
      case "sugar_eye_close_set":
        document.getElementById("sugar_psw_set").type = "password";
        this.style.display = "none";
        document.getElementById("sugar_eye_open_set").style.display = "inline";
        break;
      case "token_eye_open":
        document.getElementById("token").type = "text";
        this.style.display = "none";
        document.getElementById("token_eye_close").style.display = "inline";
        break;
      case "token_eye_close":
        document.getElementById("token").type = "password";
        this.style.display = "none";
        document.getElementById("token_eye_open").style.display = "inline";
        break;
      case "zendesk_eye_close":
        document.getElementById("zendesk_password").type = "password";
        this.style.display = "none";
        document.getElementById("zendesk_eye_open").style.display = "inline";
        break;
      case "zendesk_eye_close_set":
        document.getElementById("zendesk_password").type = "password";
        this.style.display = "none";
        document.getElementById("zendesk_eye_open_set").style.display =
          "inline";
        break;
      case "zendesk_eye_open":
        document.getElementById("zendesk_password").type = "text";
        this.style.display = "none";
        document.getElementById("zendesk_eye_close").style.display = "inline";
        break;
      case "zendesk_eye_open_set":
        document.getElementById("zendesk_password").type = "text";
        this.style.display = "none";
        document.getElementById("zendesk_eye_close_set").style.display =
          "inline";
        break;
      case "agile_eye_close":
        document.getElementById("api_key_2_key").type = "password";
        this.style.display = "none";
        document.getElementById("agile_eye_open").style.display = "inline";
        break;
      case "agile_eye_close_set":
        document.getElementById("api_key_2_key_set").type = "password";
        this.style.display = "none";
        document.getElementById("agile_eye_open_set").style.display = "inline";
        break;
      case "agile_eye_open":
        document.getElementById("api_key_2_key").type = "text";
        this.style.display = "none";
        document.getElementById("agile_eye_close").style.display = "inline";
        break;
      case "agile_eye_open_set":
        document.getElementById("api_key_2_key_set").type = "text";
        this.style.display = "none";
        document.getElementById("agile_eye_close_set").style.display = "inline";
        break;
    }
  });

  /**************************************************Store paste values temparily ********************************************/

  $("input").on("keyup paste", function (e) {
    var id = $(this).attr("id");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var value = document.getElementById(id).value;
      console.log(id, value);
      switch (id) {
        case "sid":
        case "register_sid":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_sid", value: value })
          );
          break;
        case "token":
        case "register_token":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_token", value: value })
          );
          break;
        case "client_name":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_client", value: value })
          );
          break;
        case "api_key_1":
        case "api_key_1_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_1", value: value })
          );
          break;
        case "agile_domain":
        case "agile_domain_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_agile_domain", value: value })
          );
          break;
        case "api_key_2_usr":
        case "api_key_2_usr_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_2_usr", value: value })
          );
          break;
        case "api_key_2_key":
        case "api_key_2_key_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_2_key", value: value })
          );
          break;
        case "api_key_3":
        case "api_key_3_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_3", value: value })
          );
          break;
        case "zoho_portal_name_set":
        case "zoho_portal_name":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_zoho_protocol", value: value })
          );
          break;
        case "zoho_org_id_set":
        case "zoho_org_id":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_zoho_org_id", value: value })
          );
          break;
        case "dynamic_domain_name_set":
        case "dynamic_domain_name":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_dynamic_domain_name", value: value })
          );
          break;
        case "dynamic_app_id_set":
        case "dynamic_app_id":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_dynamic_app_id", value: value })
          );
          break;
        case "sugar_domain_name_set":
        case "sugar_domain_name":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_sugar_domain_name", value: value })
          );
          break;
        case "sugar_uname_set":
        case "sugar_uname":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_sugar_uname", value: value })
          );
          break;
        case "sugar_psw_set":
        case "sugar_psw":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_sugar_psw", value: value })
          );
          break;
        case "freshsales_domain_name_set":
        case "freshsales_domain_name":
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "temp_freshsales_domain_name",
              value: value,
            })
          );
          break;
        case "api_key_8_set":
        case "api_key_8":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_8", value: value })
          );
          break;
        case "podio_app_id_set":
        case "podio_app_id":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_podio_app_id", value: value })
          );
          break;
        case "zendesk_name_set":
        case "zendesk_name":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_zendesk_name", value: value })
          );
          break;
        case "zendesk_email_set":
        case "zendesk_email":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_zendesk_email", value: value })
          );
          break;
        case "zendesk_password_set":
        case "zendesk_password":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_zendesk_password", value: value })
          );
          break;
        case "followupboss_domain_name":
        case "followupboss_domain_name_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_followupboss_domain", value: value })
          );
          break;
        case "api_key_11_set":
        case "api_key_11":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_11", value: value })
          );
          break;
        case "pipedrive_domain_name":
        case "pipedrive_domain_name_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_pipedrive_domain", value: value })
          );
          break;
        case "api_key_12_set":
        case "api_key_12":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_12", value: value })
          );
          break;
        case "monday_domain_name":
        case "monday_domain_name_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_monday_domain", value: value })
          );
          break;
        case "api_key_13_set":
        case "api_key_13":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_api_key_13", value: value })
          );
          break;
        case "callback_url":
        case "callback_url_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_callback_url", value: value })
          );
          break;
        case "domain_url":
        case "domain_url_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_domain_url", value: value })
          );
          break;
        case "notes_url":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_notes_url", value: value })
          );
          break;
        case "notes_url_set":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_notes_url", value: value })
          );
          break;
        case "add_dial_numbers":
          swRegistration.active.postMessage(
            JSON.stringify({ type: "temp_dial_num", value: value })
          );
        default:
          break;
      }
    });
  });

  /**************************************************** Select numbers ***************************************************/

  $(".dropdown-content").on("click", ".user_phone_number", function () {
    console.log("id = ", this.id);
    var number = this.id;
    chrome.storage.local.get(
      ["enable_msg", "enable_vm"],
      function (localStorage) {
        if (number.indexOf("_verified") > -1) {
          number = number.split("_verified").join("");
          cid_inbound_disable_set();
          document.getElementById("disable_sms").style.display = "flex";
          document.getElementById("enable_sms").style.display = "none";
          document.getElementById("disable_vm").style.display = "inline";
          document.getElementById("enable_vm").style.display = "none";
          document.getElementById("disable_custom_sms").style.display =
            "inline";
          document.getElementById("enable_custom_sms").style.display = "none";
          document.getElementById("disable_custom_vm").style.display = "inline";
          document.getElementById("enable_custom_vm").style.display = "none";
          hide_view("enable_vm_btn");
          hide_view("enable_msg_btn");
          chrome.storage.local.set({ verified_number: "true" });
        } else {
          console.log("user_phone_number");
          if (localStorage["enable_msg"] == "true") {
            document.getElementById("disable_sms").style.display = "none";
            document.getElementById("enable_sms").style.display = "inline";
            document.getElementById("disable_custom_sms").style.display =
              "none";
            document.getElementById("enable_custom_sms").style.display =
              "inline";
          }
          if (localStorage["enable_vm"] == "true") {
            document.getElementById("disable_vm").style.display = "none";
            document.getElementById("enable_vm").style.display = "inline";
            document.getElementById("disable_custom_vm").style.display = "none";
            document.getElementById("enable_custom_vm").style.display =
              "inline";
          }
          chrome.storage.local.set({ verified_number: "false" });
        }
        document.getElementById("select_num").innerHTML =
          number + "<img src='img/drop_down.png' class='drop_down'>";
        document.getElementById("number_list").style.display = "none";
        dropdown_remove();
      }
    );
  });
  $(document).on("click", "#open_permissions", function () {
    // console.log("id","chrome://extensions");
    window.open("https://youtu.be/vjZ0MKN5ozg");
    /*navigator.serviceWorker.ready.then(function(swRegistration){
			var result = swRegistration.sync.register('open_sigin_video');
		});*/
  });
  $(".dropdown-content").on("click", ".user_client", function () {
    chrome.storage.local.set({ identity: "" });
    console.log("id = " + this.id);
    client_number = this.id.split("_");
    if (client_number[client_number.length - 1] == "") {
      chrome.storage.local.set({ twilio_number: "" });
    } else chrome.storage.local.set({ twilio_number: client_number[client_number.length - 1] });
    var identity = "";
    for (var i = 0; i < client_number.length - 1; i++) {
      if (i == 0) {
        identity = client_number[i];
      } else {
        identity += "_" + client_number[i];
      }
    }
    chrome.storage.local.set({ identity: identity });
    document.getElementById("select_cli").innerHTML =
      identity + "<img src='img/drop_down.png' class='drop_down'>";
  });
  $(".dropdown-content").on("click", ".purchase_phone_number", function () {
    purchase_number = this.id;
    document.getElementById("select_pur_num").innerHTML =
      purchase_number + "<img src='img/drop_down.png' class='drop_down'>";
    var element = document.getElementById("pur_num_list");
    console.log("element", element);
    element.style.display = "none";
  });

  $(".dropdown-content").on("click", ".user_phone_numbers", function () {
    console.log("id = ", this.id);
    var number = this.id;
    chrome.storage.local.get(
      [
        "verified_number",
        "enable_msg",
        "enable_vm",
        "change_inbound_number",
        "verified_number",
      ],
      function (localStorage) {
        if (number.indexOf("_verified") > -1) {
          number = number.split("_verified").join("");
          // cid_inbound_disable();
          document.getElementById("cid_inbound_disable").style.display =
            "inline";
          document.getElementById("cid_inbound_enable").style.display = "none";
          document.getElementById("disable_sms").style.display = "flex";
          document.getElementById("enable_sms").style.display = "none";
          document.getElementById("disable_vm").style.display = "inline";
          document.getElementById("enable_vm").style.display = "none";
          document.getElementById("disable_custom_sms").style.display =
            "inline";
          document.getElementById("enable_custom_sms").style.display = "none";
          document.getElementById("disable_custom_vm").style.display = "inline";
          document.getElementById("enable_custom_vm").style.display = "none";

          hide_view("enable_vm_btn");
          hide_view("enable_msg_btn");
          // localStorage["verified_number"] = "true";
          chrome.storage.local.set({ verified_number: "true" });
        } else {
          if (localStorage["enable_msg"] == "true") {
            document.getElementById("disable_sms").style.display = "none";
            document.getElementById("enable_sms").style.display = "inline";
            document.getElementById("disable_custom_sms").style.display =
              "none";
            document.getElementById("enable_custom_sms").style.display =
              "inline";
            show_view("enable_msg_btn");
          }
          if (localStorage["enable_vm"] == "true") {
            document.getElementById("disable_vm").style.display = "none";
            document.getElementById("enable_vm").style.display = "inline";
            document.getElementById("disable_custom_vm").style.display = "none";
            document.getElementById("enable_custom_vm").style.display =
              "inline";
            show_view("enable_vm_btn");
          }
          if (localStorage["change_inbound_number"] == "true") {
            document.getElementById("cid_inbound_disable").style.display =
              "none";
            document.getElementById("cid_inbound_enable").style.display =
              "inline";
          }
          chrome.storage.local.set({ verified_number: "false" });
          // localStorage["verified_number"] = "false";
        }
        document.getElementById("select_numbers").innerHTML =
          number + "<img src='img/drop_down.png' class='drop_down'>";
        document.getElementById("number_lists").style.display = "none";
        document.getElementById("select_num").innerHTML =
          number + "<img src='img/drop_down.png' class='drop_down'>";
        document.getElementById("number_list").style.display = "none";
        dropdown_remove();
      }
    );
  });

  /****************************************************************Templates ***********************************************************/

  $(".dropdown-content").on("click", ".import_template", function () {
    console.log("clicked", this.id);
    var index = this.id;
    get_template_array(function (temp_array) {
      if (index == "import_template") {
        import_template();
      } else {
        console.log(temp_array[index]);
        if (document.getElementById("append_text") != null) {
          document.getElementById("append_text").innerText = "";
        }
        var text = document.getElementById("message_content").innerText;
        document.getElementById("message_content").innerText =
          text + " " + temp_array[index];
        dropdown_remove();
      }
    });
  });

  $(".dropdown-content").on("click", ".import_newMsg_template", function () {
    console.log("clicked", this.id);
    var index = this.id;
    get_template_array(function (temp_array) {
      if (index == "import_newMsg_template") {
        import_newMsg_template();
      } else {
        console.log(temp_array[index]);
        if (document.getElementById("append_seperate_text") != null) {
          document.getElementById("append_seperate_text").innerText = "";
        }
        var text = document.getElementById(
          "message_seperate_content"
        ).innerText;
        document.getElementById("message_seperate_content").innerText =
          text + " " + temp_array[index];
        dropdown_remove();
      }
    });
  });

  $("#saved_templates").on("click", ".trash_item", function (e) {
    console.log("trash_item");
    e.stopPropagation();
    var temp_id = this.id;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "delete_template", param: temp_id })
      );
    });
    get_template_array(function (temp_array) {
      temp_array = temp_array;
    });
    $(this).parent().remove();
  });

  $("#saved_templates").on("click", ".update_item", function (e) {
    e.stopPropagation();
    id = this.id;
    console.log("id", this.id);
    id = id.split("update_").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_new_template");
    });
    get_template_array(function (temp_array) {
      temp_array = temp_array;
      console.log("update element ", temp_array[id]);
      update_template = temp_array[id];
      console.log("update_template", update_template);
      document.getElementById("template_text").value = temp_array[id];
      document.getElementById("create_template").innerHTML = "UPDATE";
      document.getElementById("create_template").value = update_template;
    });
  });
  function get_template_array(cb) {
    chrome.storage.local.get(["saved_template"], function (localStorage) {
      if (localStorage.hasOwnProperty("saved_template")) {
        var temp_array = JSON.parse(localStorage.saved_template);
        cb(temp_array);
      } else {
        cb([]);
      }
    });
  }

  /**************************************************************** Show dropdown list for numbers ***********************************************************/

  $("#crm_dropbtn_set").click(function () {
    var element = document.getElementById("crm_dropdown-content_set");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });
  $("#select_pur_num").click(function () {
    console.log("select_pur_num");
    var element = document.getElementById("pur_num_list");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });
  $("#crm_dropbtn").click(function () {
    var element = document.getElementById("crm_dropdown-content");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });

  $("#select_cli").click(function () {
    var element = document.getElementById("client_list");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });
  $("#select_num").click(function () {
    var element = document.getElementById("number_list");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });
  $("#select_numbers").click(function () {
    search_key = "";
    var element = document.getElementById("number_lists");
    console.log("element", element);
    element.style.display = "inline";
    element.classList.toggle("show");
  });

  /**************************************************************** Click CRM on dropdown ***********************************************************/

  $(".crm_type_set").click(function () {
    var crm = this.innerHTML;
    var element = document.getElementById("crm_dropbtn_set");
    element.value = this.id;
    element.innerHTML = crm + '<img src="img/drop_down.png" class="drop_down">';
    console.log(this.id);
    select_crm(this.id, "set");
    document.getElementById("crm_dropdown-content_set").style.display = "none";
    console.log("dropdown_remove1");
    dropdown_remove();
  });

  $(".crm_type").click(function () {
    var crm = this.innerHTML;
    var element = document.getElementById("crm_dropbtn");
    element.value = this.id;
    element.innerHTML = crm + '<img src="img/drop_down.png" class="drop_down">';
    console.log(this.id);
    select_crm(this.id, "update");
    document.getElementById("crm_dropdown-content").style.display = "none";
    console.log("dropdown_remove2");
    dropdown_remove();
  });

  /**************************************************************** Work as backspace ***********************************************************/
  $("#back_space")
    .on("mousedown", function () {
      clear_one();
      timeoutId1 = setTimeout(function () {
        timeinteval = setInterval(clear_multiple, 200);
      }, 1000);
    })
    .on("mouseup", function () {
      clearTimeout(timeoutId1);
      clearInterval(timeinteval);
    });
  var search_key = "";
  function clear_one() {
    console.log("back_space clicked for clear one");

    var val = $("#phone_number").val();
    val = val.substr(0, val.length - 1);
    console.log("val", val);
    var num = format_number(val);
    $("#phone_number").val(num);
    console.log("val sdcsdc", num);
    if ($("#phone_number").val() == "") {
      clearInterval(timeinteval);
      clearTimeout(timeoutId1);
      hide_view("back_space");
    }
    /*if($("#phone_number").val() == "" && chrome.extension.getBackgroundPage().state != "ready"){
      console.log("sdcsdcsdcsd",$("#phone_number").val())
      hide_view("phone_number_div");
      show_view("dial_num");
    }*/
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

  /**************************************************************** Type number at ready page ***********************************************************/

  $(document).keydown(function (e) {
    if (!$("#phone_number").is(":focus")) {
      console.log(
        "state",
        document.getElementById("add_auto_dialer").style.display
      );
      if (
        (document.getElementById("bottom_button_home_select").style.display =="inline" &&
        document.getElementById("add_auto_dialer").style.display != "inline") || 
        (document.getElementById("phone").style.display =="inline" &&
        document.getElementById("add_auto_dialer").style.display != "inline")
      ) {
        var keycode = e.keyCode;
        console.log(e.which);
        if (e.key == " ") {
          chrome.storage.local.get(
            ["pause_auto_dial"],
            function (localStorage) {
              if (localStorage["pause_auto_dial"] == "true") {
                console.log("unpause auto dial");
                unpause_auto_dial();
              } else {
                console.log("pause auto dial");
                pause_auto_dial();
              }
            }
          );
        }
        var key = key_code_numbers(keycode);
        if (key == "slice") {
          var num_val = $("#phone_number").val();
          num_val = num_val.slice(0, -1);
          console.log("num_val", num_val);
          $("#phone_number").val(num_val);
          key = "";
        } else if (key == "start_call") {
          start_call();
          key = "";
        }
        console.log("key", key);
        var num = $("#phone_number").val();
        console.log("num", num);
        var number = num.toString() + key.toString();
        console.log("number", number);
        number = format_number(number);
        $("#phone_number").val(number);
        if (key != "") {
          navigator.serviceWorker.ready.then(function (swRegistration) {
            swRegistration.active.postMessage(
              JSON.stringify({ type: "send_Digits", key: key })
            );
          });
        }
        if ($("#phone_number").val() != "") show_view("back_space");
        /*if($("#phone_number").val() == "" && chrome.extension.getBackgroundPage().state != "ready"){
          console.log("sdcsdcsdcsd",$("#phone_number").val())
          hide_view("phone_number_div");
          show_view("dial_num");
        }*/
      } else if (
        document.getElementById("select_number").style.display == "inline" ||
        document.getElementById("change_number").style.display == "inline"
      ) {
        var keycode = e.keyCode;

        if (key_code_numbers(keycode) == "slice") {
          search_key = search_key.substring(0, search_key.length - 1);
        } else {
          search_key = search_key + key_code_numbers(keycode);
          console.log("key", search_key);
        }
        var avl_nums = get_avail_numbers();
        avl_nums = avl_nums.filter(onlyUnique);
        var avl_serch_nums = search_numbers_in_list(search_key, avl_nums);
        console.log(avl_serch_nums);
        if (search_key == "") avl_serch_nums = avl_nums;
        var avl_num_list = "";
        if (
          document.getElementById("select_number").style.display == "inline"
        ) {
          for (var i = 0; i < avl_serch_nums.length; i++) {
            if (avl_serch_nums[i].indexOf("_verified") > -1) {
              avl_num_list +=
                "<div id='" +
                avl_serch_nums[i] +
                "' class='user_phone_numbers'>" +
                avl_serch_nums[i].split("_verified").join("") +
                " (Outbound only)</div>";
            } else {
              avl_num_list +=
                "<div id='" +
                avl_serch_nums[i] +
                "' class='user_phone_numbers'>" +
                avl_serch_nums[i] +
                "</div>";
            }
            console.log(avl_num_list, "avl_num_list");
          }
          document.getElementById("number_list").innerHTML = avl_num_list;
        } else if (
          document.getElementById("change_number").style.display == "inline"
        ) {
          for (var i = 0; i < avl_serch_nums.length; i++) {
            if (avl_serch_nums[i].indexOf("_verified") > -1) {
              avl_num_list +=
                "<div id='" +
                avl_serch_nums[i] +
                "' class='user_phone_numbers'>" +
                avl_serch_nums[i].split("_verified").join("") +
                " (Outbound only)</div>";
            } else {
              avl_num_list +=
                "<div id='" +
                avl_serch_nums[i] +
                "' class='user_phone_numbers'>" +
                avl_serch_nums[i] +
                "</div>";
            }
            // console.log(avl_num_list,"avl_num_list");
          }
          document.getElementById("number_lists").innerHTML = avl_num_list;
          document.getElementById("number_list").innerHTML = avl_num_list;
        }
      }
    }
  });

  function onlyUnique(value, index, self) {
    return self.indexOf(value) === index;
  }

  // usage example:
  function get_avail_numbers() {
    var avail_numbers = [];
    for (let name of document
      .getElementById("number_lists")
      .getElementsByTagName("div")) {
      avail_numbers.push(name.id);
    }
    return avail_numbers;
  }

  /**************************************************************** Search numbers in avaliable numbers in select number list ***********************************************************/

  function search_numbers_in_list(key, avl_nums) {
    console.log(key);
    var index,
      value,
      result = [];
    for (index = 0; index < avl_nums.length; ++index) {
      value = avl_nums[index];
      if (value.indexOf(key) > 0) {
        result.push(value);
      }
    }
    return result;
  }

  /**************************************************************** Get number from keycode ***********************************************************/

  function key_code_numbers(keycode) {
    switch (keycode) {
      case 48:
      case 96:
        key = "0";
        break;
      case 49:
      case 97:
        key = "1";
        break;
      case 50:
      case 98:
        key = "2";
        break;
      case 51:
      case 99:
        key = "3";
        break;
      case 52:
      case 100:
        key = "4";
        break;
      case 53:
      case 101:
        key = "5";
        break;
      case 54:
      case 102:
        key = "6";
        break;
      case 55:
      case 103:
        key = "7";
        break;
      case 56:
      case 104:
        key = "8";
        break;
      case 57:
      case 105:
        key = "9";
        break;
      case 106:
        key = "*";
        break;
      case 107:
        key = "+";
        break;
      case 13:
        key = "start_call";
        break;
      case 8:
        key = "slice";
        break;
      default:
        key = "";
        break;
    }
    return key;
  }

  /**************************************************************** clear multiple ***********************************************************/
  function clear_multiple() {
    var val = $("#phone_number").val();
    val = val.substr(0, val.length - 1);
    var num = format_number(val);
    $("#phone_number").val(num);
    if ($("#phone_number").val() == "") {
      clearInterval(timeinteval);
      clearTimeout(timeoutId1);
      hide_view("back_space");
    }
  }

  function myFunction() {
    // $('#phone_number').focus();
    console.log("myFunction");
    var num = $("#phone_number").val();
    num = num.substr(0, num.length - 1);
    console.log("removing last char:" + num);
    num = num + "+";
    console.log("adding + char:" + num);
    num = format_number(num);
    $("#phone_number").val(num);
    show_view("back_space");
  }

  /*************************iphone number click events handling***************************/

  var timeoutId = 0;

  $("#plus_zero")
    .on("mousedown", function () {
      timeoutId = setTimeout(myFunction, 1000);
    })
    .on("mouseup mouseleave", function () {
      clearTimeout(timeoutId);
    });

  $(".num").on("mousedown", function () {
    $("#phone_number").attr("disabled", "disabled");

    var value = $(this).attr("rel");
    console.log("entered value:" + value);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "send_Digits", key: value })
      );
    });
    if (value != "" && value != null) {
      var num = $("#phone_number").val() + value;
      var num = format_number($("#phone_number").val() + value);
      console.log("num", num);
      $("#phone_number").val(num);
    }
    if ($("#phone_number").val != "") {
      show_view("back_space");
    }
  });

  /************************************** get special chars from keycode ********************************************/

  $("#phone_number").on("keyup", function (e) {
    var value = $("#phone_number").val();
    console.log("key pressed:" + value);
    console.log("key pressed:" + e.keyCode);
    if (e.keyCode > 95 && e.keyCode < 106) var send_number = e.keyCode - 96;
    else if (e.keyCode == 106) var send_number = "*";
    else if (e.keyCode == 51) var send_number = "#";
    else if (e.keyCode == 13) start_call();
    // var send_number = "#";
    else var send_number = "";
    console.log("send_number", send_number);
    if (value != "" && value != null) {
      var num = format_number(value);
    }
    if ($("#phone_number").val() != "") {
      show_view("back_space");
    } else {
      hide_view("back_space");
    }
  });

  /***********************************Import inbox and messages and save tempates***************************************/

  $("#recent_inbox").on("click", ".inbox_item", function () {
    var number = "";
    console.log("log_clicked.");
    number = $(this).attr("val");
    console.log("number:" + number);
    if (number != undefined && number != "") {
      document.getElementById("message_content").innerText = "";
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({ type: "open_single_msg", number: number })
        );
      });
    } else {
      change_log("log_div_black", "log_black", "No message loaded");
    }
  });
  $(document).on("keyup", "#msg_to_num", function (e) {
    var number = document.getElementById("msg_to_num").value;
    $("#myDropdown_select_numbers").empty();
    var element = document.getElementById("myDropdown_select_numbers");
    show_numbers(number);
    if (number.indexOf(",") > -1) {
      number = number.split(",");
      number = number[number.length - 1];
      show_numbers(number);
    }
  });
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
  function show_numbers(search_element) {
    console.log("show_numbers", search_element);
    var temp_show_array = get_show_numbers();
    var show_array = [];
    for (var i = temp_show_array.length - 1; i >= 0; i--) {
      if (temp_show_array[i].indexOf(search_element) > -1) {
        show_array.push(temp_show_array[i]);
      }
    }
    var element = document.getElementById("myDropdown_select_numbers");
    if (show_array.length == 0) {
    } else {
      for (var i = 0; i < 5; i++) {
        // console.log("body",show_array[i])
        body = show_array[i];
        if (body !== undefined) {
          var option = document.createElement("div");
          option.innerHTML = body;
          option.id = body;
          option.className = "show_available_numbers";
          element.appendChild(option);
        }
      }
      element.style.display = "inline-block";
      // element.classList.toggle("show");
    }
  }

  /**********************************************Select numbers from drop down ***************************************/

  $(".dropdown-content").on("click", ".show_available_numbers", function () {
    console.log("clicked", this.id);
    var text_area = document.getElementById("msg_to_num");
    var numbers = text_area.value;
    if (numbers.indexOf(",") > -1) {
      var numb = numbers.split(",");
      last_number = numb[numb.length - 1];
      console.log("last_number", last_number);
      numb[numb.length - 1] = this.id;
      text_area.value = numb.join();
    } else {
      text_area.value = this.id;
    }
    var element = document.getElementById("myDropdown_select_numbers");
    element.style.display = "none";
    text_area.scrollTop = text_area.scrollHeight;
    document.getElementById("msg_to_num").focus();
  });

  /********************************************** Send message from inbox ****************************************************/

  function send_msg() {
    var to_number = "";
    var from = "show_msg";
    to_number = document.getElementById("msg_to_number").innerHTML;
    to_number = to_number.trim();
    if (document.getElementById("append_text") !== null) {
      document.getElementById("append_text").innerText = "";
    }
    var body = document.getElementById("message_content").innerText;
    body = body.trim();
    document.getElementById("message_content").innerText = "";
    if (body == "") {
      change_log("log_div_black", "log_black", "Enter text.");
      document.getElementById("log_div_black").style.bottom = "15%";
    } else {
      console.log("message sending to " + to_number, body);
      if ($("#Today").length == 0) {
        time = "create";
        console.log("create");
      } else {
        time = "already_created";
      }
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "send_msg",
            to_number: to_number,
            body: body,
            from: from,
            time: time,
          })
        );
      });
    }
  }

  /********************************************** Send seperate or group message  ****************************************************/

  function send_seperate_msg() {
    var to_number = "";
    var from = "write_msg";
    to_number = document.getElementById("msg_to_num").value;
    to_number = to_number.trim();

    if (document.getElementById("append_seperate_text") !== null) {
      document.getElementById("append_seperate_text").innerText = "";
    }
    body = document.getElementById("message_seperate_content").innerText;
    body = body.trim();
    document.getElementById("message_seperate_content").innerText = "";
    if (body == "") {
      change_log("log_div_black", "log_black", "Enter text.");
      document.getElementById("log_div_black").style.bottom = "15%";
    } else if (to_number == "") {
      console.log("Enter a valid number.");
      change_log("log_div_black", "log_black", "Enter a valid number.");
      document.getElementById("log_div_black").style.bottom = "45%";
    } else {
      console.log("Enter a non valid number.");
      var time = "";
      if (to_number.indexOf(",") > -1) {
        to_number = to_number.split(",");
        console.log("name", to_number);
        navigator.serviceWorker.ready.then(function (swRegistration) {
          for (var i = to_number.length - 1; i >= 0; i--) {
            to_number[i]=to_number[i].replace(/[\u202A-\u202E\u200B-\u200F\u2060-\u2064]/g, '');
            to_number[i] = to_number[i].replace(/\./g, "");
            console.log(
              "to_number",
              // to_number[i],
              to_number,
              // isNaN(to_number[i])
            );
          }
            // if (isNaN(to_number[i])) {
              // console.log("name", to_number[i]);
              // to_number[i] = get_number_from_name(to_number[i]);
              if (to_number != "") {
                to_number = to_number;
                console.log("number", to_number);
              } else {
                change_log(
                  "log_div_black",
                  "log_black",
                  "Entered name " +
                    to_number[i] +
                    " <br>cannot find valid number in inbox"
                );
                document.getElementById("log_div_black").style.bottom = "45%";
                // continue;
              }
            // }
            console.log(
              "to_number",
              // to_number[i],
              to_number,
              // isNaN(to_number[i])
            );
            var send_nu = to_number;
            console.log("to_number", send_nu);
            swRegistration.active.postMessage(
              JSON.stringify({
                type: "send_msg",
                to_number: send_nu,
                body: body,
                from: from,
                time: time,
              })
            );
          // }
        });
      } else {
        if (isNaN(to_number)) {
          console.log("name", to_number);
          to_number=to_number.replace(/[\u202A-\u202E\u200B-\u200F\u2060-\u2064]/g, '');
          to_number= to_number.replace(/\./g, "");
          var to_numbers=[];
          to_numbers.push(to_number)
          // to_numb = get_number_from_name(to_number);
          // for (i = 0; i < to_numb.length; i++) {
            // console.log("number", to_numb[i]);
            navigator.serviceWorker.ready.then(function (swRegistration) {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "send_msg",
                  to_number: to_numbers,
                  body: body,
                  from: from,
                  time: time,
                })
              );
            });
          // }
        } else if (to_number != "") {
          navigator.serviceWorker.ready.then(function (swRegistration) {
            swRegistration.active.postMessage(
              JSON.stringify({
                type: "send_msg",
                to_number: to_number,
                body: body,
                from: from,
                time: time,
              })
            );
          });
        } else {
          change_log(
            "log_div_black",
            "log_black",
            "Entered name " +
              to_number +
              " <br>cannot find valid number in inbox"
          );
          document.getElementById("log_div_black").style.bottom = "45%";
        }
      }
    }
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
  /*********************************************************** Templates  ****************************************************/

  function save_template() {
    if (document.getElementById("append_text") !== null) {
      document.getElementById("append_text").innerText = "";
    }
    var body = document.getElementById("message_content").innerText;
    body = body.trim();
    if (body == "") {
      change_log("log_div_black", "log_black", "Enter text.");
      document.getElementById("log_div_black").style.bottom = "15%";
    } else {
      store_template(body);
    }
    console.log("dropdown_remove4");
    dropdown_remove();
  }
  function store_template(body) {
    chrome.storage.local.get(["saved_template"], function (localStorage) {
      if (!localStorage.hasOwnProperty("saved_template")) {
        var content = [];
        content.push(body);
        chrome.storage.local.set({ saved_template: JSON.stringify(content) });
        change_log("log_div_black", "log_black", "Template saved.");
      } else {
        var templates = JSON.parse(localStorage.saved_template);
        if (templates.indexOf(body) == -1) {
          templates.push(body);
        }
        chrome.storage.local.set({ saved_template: JSON.stringify(templates) });
        change_log("log_div_black", "log_black", "Template saved.");
      }
    });
  }
  function save_seperate_template() {
    body2 = document.getElementById("message_seperate_content").innerText;
    body2 = body2.trim();
    console.log("body2", body2);
    if (body2 == "") {
      change_log("log_div_black", "log_black", "Enter text.");
      document.getElementById("log_div_black").style.bottom = "15%";
    } else {
      store_template(body2);
    }
    console.log("dropdown_remove5");
    dropdown_remove();
  }
  function import_template() {
    console.log("dropdown_remove6");
    dropdown_remove();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "import_template", param: "from_sms" })
      );
    });
  }
  function import_newMsg_template() {
    console.log("dropdown_remove7");
    dropdown_remove();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "import_template", param: "from_write_msg" })
      );
    });
  }
  /*********************************************************** Open new message UI  ****************************************************/
  function update_ui_to_create_msg() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_create_msg");
    });
  }

  /*********************************************************** Remove all dropdown appears  ****************************************************/
  function dropdown_remove() {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    document.getElementById("number_lists").style.display = "none";
    document.getElementById("client_list").style.display = "none";

    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }

  /*********************************************************** Select CRM and hide or show add evemts to crm  ****************************************************/

  function select_crm(c, set) {
    console.log("crm", c);
    var page = "";
    if (set == "set") {
      page = "_set";
    }
    if (
      localStorage.hasOwnProperty("crm_write_notes") &&
      localStorage["crm_write_notes"] == "true"
    ) {
      show_view("crm_write_notes_enable");
      hide_view("crm_write_notes_disable");
    } else {
      hide_view("crm_write_notes_enable");
      show_view("crm_write_notes_disable");
    }
    switch (c) {
      case "nil":
        // hide_view("crm_write_notes_enable");
        // hide_view("crm_write_notes_disable");
        show_crm("manual_script" + page);
        break;
      case "1":
        show_crm("crm_1" + page);
        break;
      case "2":
        show_crm("crm_2" + page);
        break;
      case "3":
        show_crm("crm_3" + page);
        break;
      case "4":
        show_crm("crm_4" + page);
        break;
      case "5":
        show_crm("crm_5" + page);
        break;
      case "6":
        show_crm("crm_6" + page);
        break;
      case "7":
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        show_crm("crm_7" + page);
        break;
      case "8":
        show_crm("crm_8" + page);
        break;
      case "9":
        show_crm("crm_9" + page);
        break;
      case "10":
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        show_crm("crm_10" + page);
        break;
      case "11":
        show_crm("crm_11" + page);
        break;
      case "12":
        show_crm("crm_12" + page);
        break;
      case "13":
        show_crm("crm_13" + page);
        break;
      default:
        hide_view("crm_write_notes_enable");
        hide_view("crm_write_notes_disable");
        show_crm("nil");
        break;
    }
  }

  function show_crm(id) {
    console.log("change option for ", id);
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
      "crm_6_set",
      "crm_6",
      "crm_7_set",
      "crm_7",
      "crm_8_set",
      "crm_8",
      "crm_9_set",
      "crm_9",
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
        document.getElementById(element).style.display = "inline";
      } else {
        document.getElementById(element).style.display = "none";
      }
    });
    if (id == "manual_script" || id == "manual_script_set") {
      var x = id.replace("manual_script", "domain_manual");
      document.getElementById(x).style.display = "inline";
      var y = x.replace("domain_manual", "manual_script_notes_crm");
      document.getElementById(y).style.display = "inline";
    } else {
      document.getElementById("domain_manual").style.display = "none";
      document.getElementById("domain_manual_set").style.display = "none";
      document.getElementById("manual_script_notes_crm").style.display = "none";
      document.getElementById("manual_script_notes_crm_set").style.display =
        "none";
    }
  }

  /*********************************************************Templates dropdown *******************************************/

  function dropbtn() {
    console.log("dropbtn");
    get_template_array(function (temp_array) {
      var element = document.getElementById("myDropdown");
      $("#myDropdown").empty();
      console.log("temp_array", temp_array.length);
      if (temp_array.length == 0) {
        body = "No saved templates";
        var option = document.createElement("div");
        option.innerHTML = body;
        option.id = "import_newMsg_template";
        option.className = "import_template";
        element.appendChild(option);
      } else {
        for (var i = 0; i < 6; i++) {
          console.log("body", temp_array[i]);
          if (i == 5) {
            body = "More ...";
            var option = document.createElement("div");
            option.innerHTML = body;
            option.id = "import_template";
            option.className = "import_template";
            element.appendChild(option);
          } else {
            body = temp_array[i];
            if (body !== undefined) {
              if (body.length > 20) {
                body = body.substr(0, 17) + "...";
              }
              var option = document.createElement("div");
              option.innerHTML = body;
              option.id = i;
              option.className = "import_template";
              element.appendChild(option);
            }
          }
        }
      }
      element.classList.toggle("show");
    });
  }
  function dropbtn_write_msg() {
    get_template_array(function (temp_array) {
      var element = document.getElementById("myDropdown_write_msg");
      $("#myDropdown_write_msg").empty();
      if (temp_array.length == 0) {
        body = "No saved templates";
        var option = document.createElement("div");
        option.innerHTML = body;
        option.id = "import_newMsg_template";
        option.className = "import_newMsg_template";
        element.appendChild(option);
      } else {
        for (var i = 0; i < 6; i++) {
          console.log("body", temp_array[i]);
          if (i == 5) {
            body = "More ...";
            var option = document.createElement("div");
            option.innerHTML = body;
            option.id = "import_newMsg_template";
            option.className = "import_newMsg_template";
            element.appendChild(option);
          } else {
            body = temp_array[i];
            if (body !== undefined) {
              if (body.length > 20) {
                body = body.substr(0, 17) + "...";
              }
              var option = document.createElement("div");
              option.innerHTML = body;
              option.id = i;
              option.className = "import_newMsg_template";
              element.appendChild(option);
            }
          }
        }
      }
      element.classList.toggle("show");
    });
  }
  /***********************************************************Register Client **************************************************************/
  function register_client() {
    var sid = document.getElementById("sid").value;
    sid = sid.trim();
    var token = document.getElementById("token").value;
    token = token.trim();
    var client = document.getElementById("client_name").value;
    client = client.trim();
    document.getElementById("info_missing").style.display = "none";
    document.getElementById("text_sid").style.borderBottom =
      "1px solid #F4F2F2";
    document.getElementById("text_token").style.borderBottom =
      "1px solid #F4F2F2";
    document.getElementById("text_name").style.borderBottom =
      "1px solid #F4F2F2";

    if (sid == "" || token == "" || client == "") {
      console.log(sid, token, client);
      document.getElementById("info_missing").style.display = "inline";
      if (sid == "")
        document.getElementById("text_sid").style.borderBottom =
          "1px solid #D10000";
      if (token == "")
        document.getElementById("text_token").style.borderBottom =
          "1px solid #D10000";
      if (client == "")
        document.getElementById("text_name").style.borderBottom =
          "1px solid #D10000";
    } else if (!/^\w+$/.test(client)) {
      change_log(
        "log_div",
        "log",
        "Client name should not contain spaces <br> or special characters."
      );
    } else {
      console.log(sid, token, client);
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "register_client",
            sid: sid,
            token: token,
            client: client,
          })
        );
      });
    }
  }

  /*********************************************************** Register using code ****************************************************/
  function register_code() {
    var sid = document.getElementById("register_sid").value;
    sid = sid.trim();
    var token = document.getElementById("register_token").value;
    token = token.trim();
    document.getElementById("info_missing").style.display = "none";
    document.getElementById("text_rsid").style.borderBottom =
      "1px solid #F4F2F2";
    document.getElementById("text_rtoken").style.borderBottom =
      "1px solid #F4F2F2";
    if (sid == "" || token == "") {
      console.log(sid, token, client);
      document.getElementById("info_missing").style.display = "inline";
      if (sid == "")
        document.getElementById("text_rsid").style.borderBottom =
          "1px solid #D10000";
      if (token == "")
        document.getElementById("text_rtoken").style.borderBottom =
          "1px solid #D10000";
    } else {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({ type: "save_credentials", sid: sid, token: token })
        );
      });
    }
  }
  function activate_user() {
    var activate_user_code =
      document.getElementById("activate_user_code").value;
    console.log("activate_user_code", activate_user_code);
    activate_user_code = activate_user_code.trim();
    if (activate_user_code == "") {
      document.getElementById("activate_user_code").style.borderBottom =
        "1px solid #D10000";
      change_log("log_div", "log", "Please enter activation code.");
    } else {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "register_user_activate_code",
            activate_user_code: activate_user_code,
          })
        );
      });
    }
  }
  /***********************************************************Open settings **************************************************************************/
  function open_crm_settings() {
    console.log("open_crm_settings");
    document.getElementById("crm_dropdown-content").style.display = "none";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_open_crm_settings");
    });
  }
  function open_general_settings() {
    chrome.storage.local.get(
      ["crm_type", "registered", "twiliocallislicensed", "usr_email"],
      function (localStorage) {
        if (
          localStorage["crm_type"] == "true" ||
          localStorage["registered"] == true
        ) {
          console.log("open_general_settings");
          navigator.serviceWorker.ready.then(function (swRegistration) {
            var result = swRegistration.sync.register("open_general_settings");
          });
          if (localStorage["crm_type"] == "5")
            document.getElementById("crm_id").innerHTML =
              "CRM Connection: ZOHO";
          if (localStorage["crm_type"] == "1")
            document.getElementById("crm_id").innerHTML =
              "CRM Connection: Insightly";
          if (localStorage["crm_type"] == "2")
            document.getElementById("crm_id").innerHTML =
              "CRM Connection: Agile CRM";
          if (localStorage["crm_type"] == "3")
            document.getElementById("crm_id").innerHTML =
              "CRM Connection: Hubspot";
          if (localStorage["crm_type"] == "nil")
            document.getElementById("crm_id").innerHTML =
              "CRM Connection: Manual script";
        } else if (
          localStorage["twiliocallislicensed"] == true ||
          localStorage["twiliocallislicensed"] == "true"
        ) {
          navigator.serviceWorker.ready.then(function (swRegistration) {
            var result = swRegistration.sync.register("update_ui_unregistered");
          });
        } else {
          navigator.serviceWorker.ready.then(function (swRegistration) {
            var result = swRegistration.sync.register("getLicense");
          });
        }
      }
    );
  }
  function Reset_confirmation() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_reset_confirmation");
    });
  }
  function open_voicemail_settings() {
    console.log("voicemail_settings");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register(
        "update_ui_open_voicemail_settings"
      );
    });
  }
  function reset_app() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("reset_app");
    });
    location.reload();
  }
  /************************************************Set numbers in twilio *****************************************************/
  function set_voice_url() {
    var number = document.getElementById("select_num").innerHTML;
    number = number.split("<img");
    number = number[0];
    console.log("setting voice url for the number:" + number);
    if (number != null) {
      if (temp_activate_code == "exist") {
        client_name = document.getElementById("enterprise_client_name").value;
        chrome.storage.local.set({ identity: client_name });
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "state_var",
              var_name: "state",
              value: "ready",
            })
          );
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "set_voice_url",
              number: number,
              state: "ready",
            })
          );
        });
      } else {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "set_voice_url",
              number: number,
              state: "ask_url",
            })
          );
        });
      }
    } else {
      console.log("log_div No numbers available");
    }
  }

  function set_client_name() {
    var client_name = document.getElementById("input_client_name").value;
    chrome.storage.local.set({ identity: client_name });
    chrome.storage.local.get(["number"], function (localStorage) {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "set_voice_url",
            number: localStorage["number"],
            state: "ask_url",
          })
        );
      });
    });
  }
  /****************************************************CRM and General Settings ************************************************************/

  function set_crm() {
    update_callback_url(
      "crm_dropbtn_set",
      "domain_url_set",
      "callback_url_set",
      "notes_url_set",
      "api_key_1_set",
      "api_key_2_usr_set",
      "api_key_2_key_set",
      "agile_domain_set",
      "api_key_3_set",
      "salesforce_instance_name_set",
      "salesforce_owner_id_set",
      "salesforce_client_secret_set",
      "api_key_4_set",
      "zoho_portal_name_set",
      "zoho_org_id_set",
      "dynamic_domain_name_set",
      "dynamic_app_id_set",
      "sugar_domain_name_set",
      "sugar_uname_set",
      "sugar_psw_set",
      "freshsales_domain_name_set",
      "api_key_8_set",
      "podio_app_id_set",
      "zendesk_name_set",
      "zendesk_email_set",
      "zendesk_password_set",
      "followupboss_domain_name_set",
      "api_key_11_set",
      "pipedrive_domain_name_set",
      "api_key_12_set",
      "monday_domain_name_set",
      "api_key_13_set",
      "set"
    );
  }
  function update_crm() {
    update_callback_url(
      "crm_dropbtn",
      "domain_url",
      "callback_url",
      "notes_url",
      "api_key_1",
      "api_key_2_usr",
      "api_key_2_key",
      "agile_domain",
      "api_key_3",
      "salesforce_instance_name",
      "salesforce_owner_id",
      "salesforce_client_secret",
      "api_key_4",
      "zoho_portal_name",
      "zoho_org_id",
      "dynamic_domain_name",
      "dynamic_app_id",
      "sugar_domain_name",
      "sugar_uname",
      "sugar_psw",
      "freshsales_domain_name",
      "api_key_8",
      "podio_app_id",
      "zendesk_name",
      "zendesk_email",
      "zendesk_password",
      "followupboss_domain_name",
      "api_key_11",
      "pipedrive_domain_name",
      "api_key_12",
      "monday_domain_name",
      "api_key_13",
      "update"
    );
  }
  function skip_callback_url() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("skip_callback_url");
    });
  }

  function update_callback_url(
    crm_type_tag,
    domain_tag,
    callback_url_tag,
    notes_url_tag,
    api_key_1_tag,
    api_key_2_usr_tag,
    api_key_2_key_tag,
    agile_domain_tag,
    api_key_3_tag,
    salesforce_instance_name_tag,
    salesforce_owner_id_tag,
    salesforce_client_secret_tag,
    api_key_4_tag,
    zoho_portal_tag,
    zoho_org_id_tag,
    dynamic_domain_name_tag,
    dynamic_app_id_tag,
    sugar_domain_name_tag,
    sugar_uname_tag,
    sugar_psw_tag,
    freshsales_domain_name_tag,
    api_key_8_tag,
    podio_app_id_tag,
    zendesk_name_tag,
    zendesk_email_tag,
    zendesk_password_tag,
    followupboss_domain_name_tag,
    api_key_11_tag,
    pipedrive_domain_name_tag,
    api_key_12_tag,
    monday_domain_name_tag,
    api_key_13_tag,
    update_or_set
  ) {
    var re =
      /^(http[s]?:\/\/){0,1}(www\.){0,1}[a-zA-Z0-9\.\-]+\.[a-zA-Z]{2,5}[\.]{0,1}/;
    var test_ok = false;
    var crm_type = document.getElementById(crm_type_tag).value;
    console.log("crm_type", crm_type);
    var domain_url = document.getElementById(domain_tag).value;
    domain_url = domain_url.trim();
    console.log("updating update_callback_url", domain_url);
    console.log(re.test(domain_url));
    if ((re.test(domain_url) && domain_url != "") || crm_type != "nil") {
      if (domain_url.indexOf(",") > -1) {
        total_domain_url = domain_url.split(",");
        if (total_domain_url.length < 6) {
          test_ok = true;
        } else {
          test_ok = false;
          change_log("log_div", "log", "Only 5 domain Urls are supported");
          return false;
        }
      }
    } else {
      change_log("log_div", "log", "enter valid CRM domain.");
      return false;
    }

    switch (crm_type) {
      case "nil":
        var url = document.getElementById(callback_url_tag).value;
        var notes_url = document.getElementById(notes_url_tag).value;
        url = url.trim();
        url = url.split(",").join("/");
        notes_url = notes_url.trim();
        console.log("url", url);
        if (!re.test(url) && url != "" && !re.test(notes_url)) {
          change_log(
            "log_div",
            "log",
            "enter valid address to fetch CRM details."
          );
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_url,
          url,
          notes_url,
          null,
          null,
          update_or_set
        );
        break;
      case "1":
        var api_key = document.getElementById(api_key_1_tag).value;
        api_key = api_key.trim();
        if (api_key == "") {
          change_log("log_div", "log", "enter valid API key for CRM.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          "insightly.com",
          api_key,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "2":
        var api_key_2_usr = document.getElementById(api_key_2_usr_tag).value;
        api_key_2_usr = api_key_2_usr.trim();
        var api_key_2_key = document.getElementById(api_key_2_key_tag).value;
        api_key_2_key = api_key_2_key.trim();
        var api_key_2 = api_key_2_usr + ":" + api_key_2_key;
        var agile_domain = document.getElementById(agile_domain_tag).value;
        agile_domain = agile_domain.trim();
        if (api_key_2_usr == "" || api_key_2_key == "" || agile_domain == "") {
          change_log("log_div", "log", "enter valid CRM details.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          "agilecrm.com",
          api_key_2,
          agile_domain,
          null,
          null,
          update_or_set
        );
        break;
      case "3":
        var api_key = document.getElementById(api_key_3_tag).value;
        api_key = api_key.trim();
        if (api_key == "") {
          change_log("log_div", "log", "enter valid API key for CRM.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          "app.hubspot.com",
          api_key,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "4":
        var owner_id = document.getElementById(salesforce_owner_id_tag).value;
        owner_id = owner_id.trim();
        chrome.storage.local.get(["crm_write_notes"], function (localStorage) {
          if (owner_id == "" && localStorage["crm_write_notes"] == "true") {
            change_log("log_div", "log", "enter valid owner id for CRM.");
            test_ok = false;
            return false;
          }
          update_bg_CRM(
            crm_type,
            "force.com",
            owner_id,
            null,
            null,
            null,
            update_or_set
          );
        });
        break;
      case "5":
        navigator.serviceWorker.ready.then(function (swRegistration) {
          var portal_name = document
            .getElementById(zoho_portal_tag)
            .value.trim();
          var org_id = document.getElementById(zoho_org_id_tag).value.trim();
          if (portal_name == "" || org_id == "") {
            swRegistration.sync.register("set_state_page");
            update_bg_CRM(
              crm_type,
              "zoho.com",
              null,
              null,
              null,
              null,
              update_or_set
            );
          } else {
            swRegistration.sync.register("set_state_page");
            chrome.storage.local.set({ zoho_portal_name: portal_name });
            update_bg_CRM(
              crm_type,
              "zoho.com",
              portal_name,
              org_id,
              null,
              null,
              update_or_set
            );
          }
        });
        break;
      case "6":
        var domain_url = document
          .getElementById(dynamic_domain_name_tag)
          .value.trim();
        var dynamic_app_id = document
          .getElementById(dynamic_app_id_tag)
          .value.trim();
        if (domain_url == "") {
          change_log("log_div", "log", "enter valid domain name.");
          test_ok = false;
          return false;
        } else if (dynamic_app_id == "") {
          change_log(
            "log_div",
            "log",
            "enter valid App id of your dynamic crm."
          );
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_url,
          dynamic_app_id,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "7":
        var domain_url = document
          .getElementById(sugar_domain_name_tag)
          .value.trim();
        var sugar_uname = document.getElementById(sugar_uname_tag).value.trim();
        var sugar_psw = document.getElementById(sugar_psw_tag).value.trim();
        if (domain_url == "") {
          change_log("log_div", "log", "enter valid domain name.");
          test_ok = false;
          return false;
        } else if (sugar_uname == "" || sugar_psw == "") {
          change_log("log_div", "log", "enter valid credentials of Sugar CRM.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_url,
          sugar_uname,
          sugar_psw,
          null,
          null,
          update_or_set
        );
        break;
      case "8":
        var domain_url = document
          .getElementById(freshsales_domain_name_tag)
          .value.trim();
        var api_key = document.getElementById(api_key_8_tag).value.trim();
        if (domain_url == "" || api_key == "") {
          change_log("log_div", "log", "enter valid credentials.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_url,
          api_key,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "9":
        console.log(podio_app_id_tag);
        var podio_app_id = document
          .getElementById(podio_app_id_tag)
          .value.trim();
        if (podio_app_id == "") {
          change_log("log_div", "log", "enter valid App Id.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          "podio.com",
          podio_app_id,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "10":
        var domain_name = document
          .getElementById(zendesk_name_tag)
          .value.trim();
        var zendesk_email_add = document
          .getElementById(zendesk_email_tag)
          .value.trim();
        var zendesk_password = document
          .getElementById(zendesk_password_tag)
          .value.trim();
        if (
          domain_name == "" ||
          zendesk_email_add == "" ||
          zendesk_password == ""
        ) {
          change_log("log_div", "log", "enter valid credentials of zendesk.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_name,
          zendesk_email_add,
          zendesk_password,
          null,
          null,
          update_or_set
        );
        break;
      case "11":
        var domain_name = document
          .getElementById(followupboss_domain_name_tag)
          .value.trim();
        var api_key_11 = document.getElementById(api_key_11_tag).value.trim();
        if (domain_name == "" || api_key_11 == "") {
          change_log(
            "log_div",
            "log",
            "enter valid credentials of Followupboss."
          );
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_name,
          api_key_11,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "12":
        var domain_name = document
          .getElementById(pipedrive_domain_name_tag)
          .value.trim();
        var api_key_12 = document.getElementById(api_key_12_tag).value.trim();
        if (domain_name == "" || api_key_12 == "") {
          change_log(
            "log_div",
            "log",
            "enter valid credentials of Pipedrive CRM."
          );
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_name,
          api_key_12,
          null,
          null,
          null,
          update_or_set
        );
        break;
      case "13":
        var domain_name = document
          .getElementById(monday_domain_name_tag)
          .value.trim();
        var api_key_13 = document.getElementById(api_key_13_tag).value.trim();
        if (domain_name == "" || api_key_13 == "") {
          change_log("log_div", "log", "enter valid credentials of Monday.");
          test_ok = false;
          return false;
        }
        update_bg_CRM(
          crm_type,
          domain_name,
          api_key_13,
          null,
          null,
          null,
          update_or_set
        );
        break;
      default:
        console.log("crm_type_tag", crm_type_tag);
        if (crm_type_tag == "crm_dropbtn_set") {
          console.log("123");
          change_log("log_div", "log", "Select a CRM");
          test_ok = false;
          return false;
        }
        update_bg_CRM(crm_type, "", null, null, null, null, update_or_set);
        break;
    }
    if (crm_type != "5") clear_input_in_settingsUI();
  }
  function set_general() {
    update_callback_general(
      "hit_on_ring_enable_set",
      "enable_sms_set",
      "enable_vm_set",
      "vm_greeting_text_set",
      "click_to_call_set",
      "click_to_sms_set",
      "ask_user_set",
      "set"
    );
  }
  function skip_callback_general() {
    clear_input_in_settingsUI();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("skip_callback_general");
    });
  }
  function set_disable_sms() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        document.getElementById("enable_sms_set").style.display = "none";
        document.getElementById("disable_sms_set").style.display = "inline";
        chrome.storage.local.set({
          enable_msg: "false",
          click_to_call: "true",
          click_to_sms: "false",
          ask_user: "false",
        });
        hide_view("enable_msg_btn");
      }
    });
  }
  function set_enable_sms() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        document.getElementById("disable_sms_set").style.display = "none";
        document.getElementById("enable_sms_set").style.display = "inline";
        chrome.storage.local.set({ enable_msg: "true" });
        show_view("enable_msg_btn");
      }
    });
  }
  function set_disable_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        document.getElementById("enable_vm_set").style.display = "none";
        document.getElementById("disable_vm_set").style.display = "inline";
        chrome.storage.local.set({ enable_vm: "false" });
        hide_view("enable_vm_btn");
        show_view("disable_vm");
        hide_view("enable_vm");
        chrome.storage.local.remove(["vm_greeting"]);
      }
    });
  }
  function set_enable_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        document.getElementById("disable_vm_set").style.display = "none";
        document.getElementById("enable_vm_set").style.display = "inline";
        chrome.storage.local.set({ enable_vm: "true" });
        show_view("enable_vm_btn");
        show_view("enable_vm");
        hide_view("disable_vm");
        chrome.storage.local.set({ call_forward: "false" });
      }
    });
  }

  function set_hit_on_ring_enable() {
    document.getElementById("hit_on_ring_enable_set").style.display = "inline";
    document.getElementById("hit_on_ring_disable_set").style.display = "none";
    chrome.storage.local.set({ hit_on_ring: "true" });
  }
  function set_hit_on_ring_disable() {
    document.getElementById("hit_on_ring_enable_set").style.display = "none";
    document.getElementById("hit_on_ring_disable_set").style.display = "inline";
    chrome.storage.local.set({ hit_on_ring: "false" });
  }
  function hit_on_ring_enable() {
    console.log("hit_on_ring_enable");
    document.getElementById("hit_on_ring_enable").style.display = "inline";
    document.getElementById("hit_on_ring_disable").style.display = "none";
    chrome.storage.local.set({ hit_on_ring: "true" });
    show_view("log_div_green");
    update_span("log_green","Crm will pop up on call");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }
  function hit_on_ring_disable() {
    console.log("hit_on_ring_disable");
    document.getElementById("hit_on_ring_enable").style.display = "none";
    document.getElementById("hit_on_ring_disable").style.display = "inline";
    chrome.storage.local.set({ hit_on_ring: "false" });
    show_view("log_div_green");
    update_span("log_green","Crm will not pop up on call");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }
  function hit_on_ring_enable_custom() {
    console.log("hit_on_ring_enable");
    document.getElementById("hit_on_ring_enable_custom").style.display =
      "inline";
    document.getElementById("hit_on_ring_disable_custom").style.display =
      "none";
    chrome.storage.local.set({ hit_on_ring: "true" });
    show_view("log_div_green");
    update_span("log_green","Crm will pop up on call");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }
  function hit_on_ring_disable_custom() {
    console.log("hit_on_ring_disable");
    document.getElementById("hit_on_ring_enable_custom").style.display = "none";
    document.getElementById("hit_on_ring_disable_custom").style.display =
      "inline";
    chrome.storage.local.set({ hit_on_ring: "false" });
    show_view("log_div_green");
    update_span("log_green","Crm will not pop up on call");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }
  function alert_sms_enable_custom() {
    document.getElementById("alert_sms_enable_custom").style.display = "inline";
    document.getElementById("alert_sms_disable_custom").style.display = "none";
    chrome.storage.local.set({ alert_sms: "true" });
  }
  function alert_sms_disable_custom() {
    document.getElementById("alert_sms_disable_custom").style.display =
      "inline";
    document.getElementById("alert_sms_enable_custom").style.display = "none";
    chrome.storage.local.set({ alert_sms: "false" });
  }
  function alert_vm_enable_custom() {
    document.getElementById("alert_vm_enable_custom").style.display = "inline";
    document.getElementById("alert_vm_disable_custom").style.display = "none";
    chrome.storage.local.set({ alert_vm: "true" });
  }
  function alert_vm_disable_custom() {
    document.getElementById("alert_vm_disable_custom").style.display = "inline";
    document.getElementById("alert_vm_enable_custom").style.display = "none";
    chrome.storage.local.set({ alert_vm: "false" });
  }
  function crm_write_notes_disable() {
    console.log("crm_write_notes_disable");
    document.getElementById("crm_write_notes_enable").style.display = "none";
    document.getElementById("crm_write_notes_disable").style.display = "inline";
    chrome.storage.local.set({ crm_write_notes: "false" });
  }
  function crm_write_notes_enable() {
    console.log("crm_write_notes_enable");
    document.getElementById("crm_write_notes_enable").style.display = "inline";
    document.getElementById("crm_write_notes_disable").style.display = "none";
    chrome.storage.local.set({ crm_write_notes: "true" });
  }
  function enable_sms() {
    console.log("enable_sms");
    chrome.storage.local.get(
      ["verified_number", "extension_type"],
      function (localStorage) {
        console.log("verified_number", localStorage["verified_number"]);
        if (localStorage["verified_number"] == "false") {
          chrome.storage.local.set({ enable_msg: "true" });
          console.log("enable_sms");
          show_view("enable_msg_btn");
          document.getElementById("enable_sms").style.display = "inline";
          document.getElementById("disable_sms").style.display = "none";
          if (localStorage.extension_type == "sub_acc_user") {
            navigator.serviceWorker.ready.then(function (swRegistration) {
              var result = swRegistration.sync.register("set_sms_url");
            });
          }
          show_view("log_div_green");
          update_span("log_green","Message Option Enabled");
          setTimeout(() => {
            hide_view("log_div_green");
          }, 1000);
        }
      }
    );
  }
  function disable_sms() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        chrome.storage.local.set({ enable_msg: "false" });
        console.log("disable_sms");
        hide_view("enable_msg_btn");
        document.getElementById("disable_sms").style.display = "flex";
        document.getElementById("enable_sms").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Message Option Disabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function enable_custom_sms() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        chrome.storage.local.set({ enable_msg: "true" });
        console.log("enable_sms");
        show_view("enable_msg_btn");
        document.getElementById("enable_custom_sms").style.display = "inline";
        document.getElementById("disable_custom_sms").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Message Option Enabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function disable_custom_sms() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        chrome.storage.local.set({ enable_msg: "false" });
        console.log("disable_sms");
        hide_view("enable_msg_btn");
        document.getElementById("disable_custom_sms").style.display = "inline";
        document.getElementById("enable_custom_sms").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Message Option Disabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }

  function enable_recording(){
    document.getElementById("greeting_on").style.display = "none";
    document.getElementById("recording_on").style.display = "inline";
    document.getElementById("vm_greeting_text").style.display = "none";
    document.getElementById("recording_audio").style.display = "inline";
    chrome.storage.local.set({ recorded_audio_vm: "true" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "record_vm",
          checked: "checked",
        })
      );
    });
    show_view("log_div_green");
    update_span("log_green","Recorded Greeting will be Taken");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }

  
  function enable_recording_custom(){
    document.getElementById("greeting_on_custom").style.display = "none";
    document.getElementById("recording_on_custom").style.display = "inline";
    document.getElementById("vm_custom_greeting_text").style.display = "none";
    document.getElementById("recording_audio_custom").style.display = "inline";
    chrome.storage.local.set({ recorded_audio_vm: "true" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "record_vm_custom",
          checked: "checked",
        })
      );
    });
    show_view("log_div_green");
    update_span("log_green","Recorded Greeting will be Taken");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }


  function disable_recording(){
    document.getElementById("greeting_on").style.display = "inline";
    document.getElementById("recording_on").style.display = "none";
    document.getElementById("recording_audio").style.display = "none";
    document.getElementById("vm_greeting_text").style.display = "inline";
    chrome.storage.local.set({ recorded_audio_vm: "false" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "record_vm",
          checked: "unchecked",
        })
      );
    });
    show_view("log_div_green");
    update_span("log_green","Typed Greeting will be Taken");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }

  function disable_recording_custom(){
    document.getElementById("greeting_on_custom").style.display = "inline";
    document.getElementById("recording_on_custom").style.display = "none";
    document.getElementById("recording_audio_custom").style.display = "none";
    document.getElementById("vm_custom_greeting_text").style.display = "inline";
    chrome.storage.local.set({ recorded_audio_vm: "false" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "record_vm_custom",
          checked: "unchecked",
        })
      );
    });
    show_view("log_div_green");
    update_span("log_green","Typed Greeting will be Taken");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  }

  function enable_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "Enable_vm",
              checked: "checked",
              update: "update",
            })
          );
        });
        console.log("enable_vm");
        document.getElementById("enable_vm").style.display = "inline";
        document.getElementById("disable_vm").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Voicemail Option Enabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function disable_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "Enable_vm",
              checked: "unchecked",
              update: "update",
            })
          );
        });
        console.log("disable_vm");
        document.getElementById("disable_vm").style.display = "inline";
        document.getElementById("enable_vm").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Voicemail Option Disabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function enable_custom_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        chrome.storage.local.set({ enable_vm: "true" });
        show_view("enable_vm_btn");
        show_view("enable_vm");
        hide_view("disable_vm");
        chrome.storage.local.set({ call_forward: "false" });
        console.log("enable_vm");
        document.getElementById("enable_custom_vm").style.display = "inline";
        document.getElementById("disable_custom_vm").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Voicemail Option Enabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function disable_custom_vm() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        chrome.storage.local.set({ enable_vm: "false" });
        hide_view("enable_vm_btn");
        show_view("disable_vm");
        hide_view("enable_vm");
        chrome.storage.local.remove(["vm_greeting"]);
        console.log("disable_vm");
        document.getElementById("disable_custom_vm").style.display = "inline";
        document.getElementById("enable_custom_vm").style.display = "none";
        show_view("log_div_green");
        update_span("log_green","Voicemail Option Disabled");
        setTimeout(() => {
          hide_view("log_div_green");
        }, 1000);
      }
    });
  }
  function enable_callforward() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({ type: "Enable_callforward", checked: "checked" })
          );
        });
        console.log("enable_vm");
        document.getElementById("enable_callforward").style.display = "inline";
        document.getElementById("disable_callforward").style.display = "none";
      }
    });
  }
  function disable_callforward() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({ type: "Enable_callforward", checked: "unchecked" })
          );
        });
        console.log("disable_vm");
        document.getElementById("disable_callforward").style.display = "inline";
        document.getElementById("enable_callforward").style.display = "none";
      }
    });
  }
  function enable_custom_callforward() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({ type: "Enable_callforward", checked: "checked" })
          );
        });
        console.log("enable_vm");
        document.getElementById("enable_custom_callforward").style.display =
          "inline";
        document.getElementById("disable_custom_callforward").style.display =
          "none";
      }
    });
  }
  function disable_custom_callforward() {
    chrome.storage.local.get(["verified_number"], function (localStorage) {
      if (localStorage["verified_number"] == "false") {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({ type: "Enable_callforward", checked: "unchecked" })
          );
        });
        console.log("disable_vm");
        document.getElementById("disable_custom_callforward").style.display =
          "inline";
        document.getElementById("enable_custom_callforward").style.display =
          "none";
      }
    });
  }
  function called_num_enable() {
    document.getElementById("called_num_enable").style.display = "inline";
    document.getElementById("called_num_disable").style.display = "none";
    chrome.storage.local.set({ show_caller_id: "true" });
    var result = swRegistration.sync.register(
      "update_ui_open_advanced_settings"
    );
  }
  function called_num_disable() {
    document.getElementById("called_num_disable").style.display = "inline";
    document.getElementById("called_num_enable").style.display = "none";
    chrome.storage.local.set({ show_caller_id: "false" });
    var result = swRegistration.sync.register(
      "update_ui_open_advanced_settings"
    );
  }
  function called_custom_num_enable() {
    document.getElementById("called_custom_num_enable").style.display =
      "inline";
    document.getElementById("called_custom_num_disable").style.display = "none";
    chrome.storage.local.set({ show_caller_id: "true" });
  }
  function called_custom_num_disable() {
    document.getElementById("called_custom_num_disable").style.display =
      "inline";
    document.getElementById("called_custom_num_enable").style.display = "none";
    chrome.storage.local.set({ show_caller_id: "false" });
  }

  function alert_sms_enable() {
    document.getElementById("alert_sms_enable").style.display = "inline";
    document.getElementById("alert_sms_disable").style.display = "none";
    chrome.storage.local.set({ alert_sms: "true" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "sendAnalyticsUsage",
          param: "turned_on_alert_sms",
        })
      );
      var result = swRegistration.sync.register(
        "update_ui_open_advanced_settings"
      );
      var result = swRegistration.sync.register("alert_sms_enable");
    });
    // location.reload();
  }
  function alert_sms_disable() {
    document.getElementById("alert_sms_disable").style.display = "inline";
    document.getElementById("alert_sms_enable").style.display = "none";
    chrome.storage.local.set({ alert_sms: "false" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "sendAnalyticsUsage",
          param: "turned_off_alert_sms",
        })
      );
      var result = swRegistration.sync.register(
        "update_ui_open_advanced_settings"
      );
      var result = swRegistration.sync.register("alert_sms_disable");
    });
    // location.reload();
  }
  function alert_vm_enable() {
    document.getElementById("alert_vm_enable").style.display = "inline";
    document.getElementById("alert_vm_disable").style.display = "none";
    chrome.storage.local.set({ alert_vm: "true" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "sendAnalyticsUsage",
          param: "turned_on_alert_vm",
        })
      );
      var result = swRegistration.sync.register(
        "update_ui_open_advanced_settings"
      );
      var result = swRegistration.sync.register("alert_vm_enable");
    });
    // location.reload();
  }
  function alert_vm_disable() {
    document.getElementById("alert_vm_disable").style.display = "inline";
    document.getElementById("alert_vm_enable").style.display = "none";
    chrome.storage.local.set({ alert_vm: "false" });
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "sendAnalyticsUsage",
          param: "turned_off_alert_vm",
        })
      );
      var result = swRegistration.sync.register(
        "update_ui_open_advanced_settings"
      );
      var result = swRegistration.sync.register("alert_vm_disable");
    });
    // location.reload();
  }
  function call_transfer_enable() {
    document.getElementById("call_transfer_enable").style.display = "inline";
    document.getElementById("call_transfer_disable").style.display = "none";
    chrome.storage.local.set({ call_transfer: "true" });
  }
  function call_transfer_disable() {
    document.getElementById("call_transfer_disable").style.display = "inline";
    document.getElementById("call_transfer_enable").style.display = "none";
    chrome.storage.local.set({ call_transfer: "false" });
  }
  $("input[type=radio][name=radAnswer]").change(function () {
    console.log("value", this.id);
    click_event(this.id);
  });
  $("input[type=radio][name=radAnswer_custom]").change(function () {
    console.log("value", this.id);
    custom_click = this.id.split("_custom").join("");
    click_event(custom_click);
  });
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
  function update_callback_general(
    hit_on_ring_tag,
    enable_msg_tag,
    enable_vm_tag,
    vm_greeting_tag,
    click_to_call_tag,
    click_to_sms_tag,
    ask_user_tag,
    update_or_set
  ) {
    var checked = "unchecked";
    var enable_msg = "unchecked";
    var click_to_call = "unchecked";
    var click_to_sms = "unchecked";
    var ask_user = "unchecked";
    var enable_vm = "unchecked";
    var vm_greeting = "";
    if (document.getElementById(hit_on_ring_tag).style.display == "inline") {
      checked = "checked";
    }
    if (document.getElementById(enable_msg_tag).style.display == "inline") {
      enable_msg = "checked";
      if (document.getElementById(click_to_call_tag).checked)
        click_to_call = "checked";
      else if (document.getElementById(click_to_sms_tag).checked)
        click_to_sms = "checked";
      else if (document.getElementById(ask_user_tag).checked)
        ask_user = "checked";
    }
    if (document.getElementById(enable_vm_tag).style.display == "inline") {
      enable_vm = "checked";
      vm_greeting = document.getElementById(vm_greeting_tag).value;
      if (vm_greeting == "") {
        change_log("log_div", "log", "enter voicemail greetings.");
      } else {
        vm_greeting = encodeURIComponent(vm_greeting);
      }
    }
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "update_general",
          checked: checked,
          enable_msg: enable_msg,
          enable_vm: enable_vm,
          vm_greeting: vm_greeting,
          click_to_call: click_to_call,
          click_to_sms: click_to_sms,
          ask_user: ask_user,
          update_or_set: update_or_set,
        })
      );
    });
  }
  /*****************************************************End settings ********************************************************/

  /*****************************************************Call process ********************************************************/
  function call_number() {
    to_phone_number = document.getElementById("msg_to_number").innerHTML;
    if (to_phone_number != "") {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "call",
            to_phone_number: to_phone_number,
            from_user: "from_user",
          })
        );
      });
    }
  }
  $("#add_submit_conf").click(function () {
    chrome.storage.local.get(["call_transfer_item"], function (localStorage) {
      var number = $("#call_trans_num").val();
      if (localStorage.hasOwnProperty("call_transfer_item")) {
        var exist_trans_num = JSON.parse(localStorage["call_transfer_item"]);
      } else {
        var exist_trans_num = [];
      }
      exist_trans_num.push(number);
      exist_trans_num = exist_trans_num.filter(onlyUnique);
      chrome.storage.local.set({
        call_transfer_item: JSON.stringify(exist_trans_num),
      });
      console.log("all_trans_numbers", exist_trans_num);
      console.log("number", number , exist_trans_num[exist_trans_num.length - 1]);
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "submit_call_transfer",
            number: exist_trans_num[exist_trans_num.length - 1],
            param: "add",
          })
        );
      });
    });
  });
  $("#blind_submit_trans").click(function () {
    var number = $("#call_trans_num").val();
    chrome.storage.local.get(["call_transfer_item"], function (localStorage) {
      if (localStorage.hasOwnProperty("call_transfer_item")) {
        var exist_trans_num = JSON.parse(localStorage["call_transfer_item"]);
      } else {
        var exist_trans_num = [];
      }
      exist_trans_num.push(number);
      exist_trans_num = exist_trans_num.filter(onlyUnique);
      chrome.storage.local.set({
        call_transfer_item: JSON.stringify(exist_trans_num),
      });
      console.log("all_trans_numbers", exist_trans_num);
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "submit_call_transfer",
            number: exist_trans_num[exist_trans_num.length - 1],
            param: "blind",
          })
        );
      });
    });
  });
  $("#warm_submit_trans").click(function () {
    var number = $("#call_trans_num").val();
    chrome.storage.local.get(["call_transfer_item"], function (localStorage) {
      if (localStorage.hasOwnProperty("call_transfer_item")) {
        var exist_trans_num = JSON.parse(localStorage["call_transfer_item"]);
      } else {
        var exist_trans_num = [];
      }
      exist_trans_num.push(number);
      exist_trans_num = exist_trans_num.filter(onlyUnique);
      chrome.storage.local.set({
        call_transfer_item: JSON.stringify(exist_trans_num),
      });
      console.log("all_trans_numbers", exist_trans_num);
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "submit_call_transfer",
            number: exist_trans_num[exist_trans_num.length - 1],
            param: "warm",
          })
        );
      });
    });
  });
  $("#trans_num_list").on("click", ".warm_transfer", function () {
    var number = this.id.split("warm_").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "submit_call_transfer",
          number: number,
          param: "warm",
        })
      );
    });
  });
  $("#trans_num_list").on("click", ".blind_transfer", function () {
    var number = this.id.split("blind_").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "submit_call_transfer",
          number: number,
          param: "blind",
        })
      );
    });
  });
  $("#trans_num_list").on("click", ".add_conf", function () {
    var number = this.id.split("add_").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "submit_call_transfer",
          number: number,
          param: "add",
        })
      );
    });
  });
  function start_call() {
    var to_phone_number = document.getElementById("phone_number").value;
    document.getElementById("phone_number").value = "";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      if (to_phone_number.indexOf("*") > -1) {
        chrome.storage.local.get([to_phone_number], function (localStorage) {
          if (!isNaN(localStorage[to_phone_number]))
            document.getElementById("phone_number").value =
              localStorage[to_phone_number];
          else document.getElementById("phone_number").value = to_phone_number;
          swRegistration.active.postMessage(
            JSON.stringify({ type: "short_cut_call", number: to_phone_number })
          );
          return;
        });
      } else if (to_phone_number != "") {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "call",
            to_phone_number: to_phone_number,
            from_user: "from_user",
          })
        );
      } else {
        swRegistration.sync.register("get_last_call_number");
      }
    });
  }
  /**************************************************************Help and Voicedrop settings ********************************************************/
  function get_help() {
    console.log("get_help");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "get_help", param: "general_setting" })
      );
    });
  }
  function get_payment() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("get_payment");
    });
  }
  function get_help_register() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "get_help", param: "sign_in_google" })
      );
    });
  }
  function add_voicedrop_page() {
    document.getElementById("record_name").innerHTML = "New Voicedrop";
    hide_view("play_record_audio");
    document.getElementById("recording_name").value = "";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_add_new_voicedrop");
    });
  }
  function record_audio() {
    hide_view("play_record_audio");
    hide_view("btn");
    show_view("btn_stop");
    hide_view("bottom_buttons");
    hide_view("back_to_vd_settings");
    document.getElementById("record_label").innerHTML = "Stop";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("new_voice_mail_record");
    });
  }

  function recording_btn_vm() {
    hide_view("recording_btn");
    show_view("stop_recording_btn");
    hide_view("play_record_audio_vm");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("new_voice_mail_record_vm");
    });
  }

  function recording_btn_vm_custom() {
    hide_view("recording_btn_custom");
    show_view("stop_recording_btn_custom");
    hide_view("play_record_audio_vm_custom");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("new_voice_mail_record_vm_custom");
    });
  }

  function stop_record_audio_vm() {
    hide_view("stop_recording_btn");
    show_view("recording_btn");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("stop_voice_mail_record");
    });
  }

    function stop_record_audio_vm_custom() {
    hide_view("stop_recording_btn_custom");
    show_view("recording_btn_custom");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("stop_voice_mail_record");
    });
  }

  function stop_record_audio() {
    // $("#save_audio").show();
    // $("#update_cancel_vd").show();
    hide_view("btn_stop");
    show_view("btn");
    show_view("bottom_buttons");
    show_view("back_to_vd_setting");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("stop_voice_mail_record");
    });
    document.getElementById("record_label").innerHTML = "Record";
    // if (document.getElementById("recording_name").value != "") {
    //   document.getElementById("save_audio").style.backgroundColor = "#2C74FD";
    // } else {
    //   document.getElementById("recording_name").focus();
    //   document.getElementById("save_audio").style.backgroundColor = "#C9DAFA";
    // }
  }

  $("#vm_greeting_text").focusout(function () {
    console.log(this.value);
    var greeting = this.value;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "save_greeting_url",
          param: encodeURIComponent(greeting),
        })
      );
    });
  });
  $("#vm_custom_greeting_text").focusout(function () {
    console.log(this.value);
    var greeting = this.value;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "save_greeting_url",
          param: encodeURIComponent(greeting),
        })
      );
    });
  });
  $("#forward_number").focusout(function () {
    console.log(this.value);
    var forward_number = this.value;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "save_forward_number",
          param: encodeURIComponent(forward_number),
        })
      );
    });
  });
  $("#forward_number_custom").focusout(function () {
    console.log(this.value);
    var forward_number = this.value;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "save_forward_number",
          param: encodeURIComponent(forward_number),
        })
      );
    });
  });

  $("#call_trans_num").focusout(function () {
    console.log(this.value);
    var transfer_number = this.value;
    if(transfer_number){
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "save_call_transfer_number",
            param: transfer_number,
          })
        );
      });
      document.getElementById("call_trans_num").value="";
    }
    else{
      
    }
  });
  // $("#recording_name").focusout(function () {
  //   var record_name = document.getElementById("recording_name").innerHTML;
  //   if (document.getElementById("recording_name").value != "") {
  //     if (
  //       document.getElementById("play_record_audio").style.display == "inline"
  //     ) {
  //       document.getElementById("save_audio").style.backgroundColor = "#2C74FD";
  //     }
  //   }
  // });

  /**************************************************** Add Voicedrops ************************************************************/

  function add_voice_mail_record() {
    if ($("#record_label").text() == "Record") {
      chrome.storage.local.get(function (localStorage) {
        var src = document.getElementById("recorded_voice_mail_src").src;
        var record_name = document
          .getElementById("recording_name")
          .value.trim();
        if (record_name == "") {
          change_log("log_div", "log", "Empty record name.");
          return;
        }
        record_name = record_name.toLowerCase();

        if (src != "" && !src.includes("chrome-extension://")) {
          if(localStorage["voice_mail_records"] != undefined &&
            localStorage["voice_mail_records"] !== "null" &&
            localStorage["voice_mail_records"].length != 0){
            if (
              Object.keys(JSON.parse(localStorage["voice_mail_records"])).length
            ) {
              json = JSON.parse(localStorage["voice_mail_records"]);
              if (json.hasOwnProperty(record_name)) {
                change_log("log_div", "log", "Record name already exists.");
                return;
              }
              json[record_name] = src;
            } else {
              var arr = new Object();
              arr[record_name] = src;
              json = arr;
            }
          }
          else{
            var arr = new Object();
            arr[record_name] = src;
            json = arr;
          }
          chrome.storage.local.set({
            voice_mail_records: JSON.stringify(json),
            current_voice_mail: src,
          });
        }
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "state_var",
              var_name: "latest_record_url",
              value: "",
            })
          );
        });
        document.getElementById("recording_name").value = "";
        hide_view("new_voicedrop");
        hide_view("save_audio");
        hide_view("update_cancel_vd");
        open_voicemail_settings();
      });
    }
  }

  $("#vd_inbox").on("click", ".vd_update", function () {
    console.log(this.id);
    id = this.id;
    chrome.storage.local.get(["voice_mail_records"], function (localStorage) {
      var vd = id.split("update_").join("");
      var vd = vd.split("_");
      vd_name = vd[0];
      vd_src = vd[1];
      navigator.serviceWorker.ready.then(function (swRegistration) {
        var result = swRegistration.sync.register(
          "update_ui_add_new_voicedrop"
        );
      });
      document.getElementById("recording_name").value = vd_name;
      change_audio_src(
        "recorded_voice_mail_audio",
        "recorded_voice_mail_src",
        vd_src
      );
      show_view("play_record_audio");
      document.getElementById("record_name").innerHTML = vd_name;
      // document.getElementById("save_audio").style.backgroundColor = "#2C74FD";
      var vd_json = JSON.parse(localStorage["voice_mail_records"]);
      console.log("before removing", vd_json);
      update_json_name = vd_name;
      update_json_url = vd_json[vd_name];
      delete vd_json[vd_name];
      console.log("after removing", vd_json);
      chrome.storage.local.set({ voice_mail_records: JSON.stringify(vd_json) });
    });
  });

  $("#vd_inbox").on("click", ".trash_vd", function () {
    console.log(this.id);
    id = this.id;
    chrome.storage.local.get(["voice_mail_records"], function (localStorage) {
      var vd_name = id.split("delete_").join("");
      var vd_json = JSON.parse(localStorage["voice_mail_records"]);
      console.log("before removing", vd_json);
      delete vd_json[vd_name];
      console.log("after removing", vd_json);
      chrome.storage.local.set({ voice_mail_records: JSON.stringify(vd_json) });
      $("#" + id)
        .parent()
        .remove();
    });
    show_view("log_div_green");
    update_span("log_green","Voicedrop Deleted successfully");
    setTimeout(() => {
      hide_view("log_div_green");
    }, 1000);
  });

  /**************************************************** Update or cancel Voicedrops ************************************************************/

  function update_cancel_vd() {
    if ($("#record_label").text() == "Record") {
      if (update_json_name != "" && update_json_url != "") {
        chrome.storage.local.get(
          ["voice_mail_records"],
          function (localStorage) {
            var vd_json = JSON.parse(localStorage["voice_mail_records"]);
            vd_json[update_json_name] = update_json_url;
            chrome.storage.local.set({
              voice_mail_records: JSON.stringify(vd_json),
            });
            update_json_name = "";
            update_json_url = "";
          }
        );
      }
      hide_view("new_voicedrop");
      hide_view("update_cancel_vd");
      hide_view("save_audio");

      open_voicemail_settings();
    }
  }

  /*******************************************************Call logs call **************************************************/

  $("#recent_log").on("click", ".log_item", function () {
    var number_to_call = $(this).attr("val");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "call",
          to_phone_number: number_to_call,
          from_user: "from_user",
        })
      );
    });
  });
  /******************************************************Voicemail ********************************************************/
  $("#vm_inbox").on("click", ".vm_log_num", function (e) {
    e.stopPropagation();
    var vm_number = this.id;
    var to_number = vm_number.split("vm_").join("");
    console.log(to_number);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "call",
          to_phone_number: to_number,
          from_user: "from_voicemail",
        })
      );
    });
  });
  $("#vm_inbox").on("click", ".trash_vm", function (e) {
    console.log("trash_vm");
    e.stopPropagation();
    var id = this.id;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "delete_vm", param: id })
      );
    });
    $(this).parent().remove();
  });

  /***************************help click events*******************************************/

  function open_feedback() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("open_feedback");
    });
  }

  $(".url_help").on("click", function () {
    help_id = this.id;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "help_open", param: help_id })
      );
    });
  });

  $(".setting_buttons_help").on("click", function () {
    var help_id = $(this).attr("id");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "help_open", param: help_id })
      );
    });
  });
  /*************************************************Message templates and open crm in msg *****************************************************/
  function open_new_template() {
    document.getElementById("template_text").value = "";
    document.getElementById("create_template").innerHTML = "CREATE";
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_new_template");
    });
  }

  function create_template() {
    if (document.getElementById("create_template").innerHTML == "UPDATE") {
      var this_value = this.value;
      get_template_array(function (temp_array) {
        var value = temp_array.indexOf(this_value);
        console.log(this_value);
        navigator.serviceWorker.ready.then(function (swRegistration) {
          swRegistration.active.postMessage(
            JSON.stringify({ type: "delete_template", param: value })
          );
        });
        console.log(value);
      });
    }
    var template_txt = document.getElementById("template_text").value;
    save_templates(template_txt);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.sync.register("update_templates");
    });
  }
  function open_crm_page() {
    number = document.getElementById("msg_to_number").innerHTML;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "check_call_hit",
          number: number,
          open_crm: "open_crm",
        })
      );
    });
  }

  /*******************************************************Auto populate**********************************************************/
  $(document).on("keydown", "#message_content", function (e) {
    var keyCode = e.keyCode || e.which;
    if (keyCode == 9) {
      e.preventDefault();
      var append_text = document.getElementById("append_text").innerText;
      document.getElementById("append_text").innerText = "";
      var exist_text = document.getElementById("message_content").innerText;
      document.getElementById("message_content").innerText =
        exist_text + append_text;
      var message = document.getElementById("message_content").innerText;
      placeCaretAtEnd(document.getElementById("message_content"));
    }
    if (keyCode == 13) {
      send_msg();
      placeCaretAtEnd(document.getElementById("message_content"));
    }
  });
  $(document).on("keyup", "#message_content", function (e) {
    var append_text = "";
    if (document.getElementById("append_text") === null) {
      var div_element = document.getElementById("message_content");
      var span_element = document.createElement("span");
      span_element.id = "append_text";
      div_element.appendChild(span_element);
    }
    document.getElementById("append_text").innerText = "";
    var message = document.getElementById("message_content").innerText;
    message = message.replace('<span id="append_text"></span>', "");
    get_template_array(function (temp_array) {
      if (temp_array.length != 0) {
        if (message != "") {
          for (var i = 0; i < temp_array.length; i++) {
            if (temp_array[i].indexOf(message) === 0) {
              var append_text = temp_array[i].replace(message, "");
              document.getElementById("append_text").innerHTML = append_text;
              break;
            }
          }
        } else {
          document.getElementById("append_text").innerText = "";
        }
      }
    });
  });
  window.onclick = function (event) {
    if (!event.target.matches(".dropbtn")) {
      if (!event.target.matches(".crm_dropbtn")) {
        dropdown_remove();
        document.getElementById("myDropdown_select_numbers").style.display =
          "none";
      }
    }
  };
  $(document).on("keydown", "#message_seperate_content", function (e) {
    var keyCode = e.keyCode || e.which;
    if (keyCode == 9) {
      e.preventDefault();
      var append_text = document.getElementById(
        "append_seperate_text"
      ).innerText;
      document.getElementById("append_seperate_text").innerText = "";
      var exist_text = document.getElementById(
        "message_seperate_content"
      ).innerText;
      document.getElementById("message_seperate_content").innerText =
        exist_text + append_text;
      var message = document.getElementById(
        "message_seperate_content"
      ).innerText;
      placeCaretAtEnd(document.getElementById("message_seperate_content"));
    }
    if (keyCode == 13) {
      send_seperate_msg();
      placeCaretAtEnd(document.getElementById("message_seperate_content"));
    }
  });
  $(document).on("keyup", "#message_seperate_content", function (e) {
    var append_text = "";
    if (document.getElementById("append_seperate_text") === null) {
      var div_element = document.getElementById("message_seperate_content");
      var span_element = document.createElement("span");
      span_element.id = "append_seperate_text";
      div_element.appendChild(span_element);
    }
    document.getElementById("append_seperate_text").innerText = "";
    var message = document.getElementById("message_seperate_content").innerText;
    message = message.replace('<span id="append_seperate_text"></span>', "");

    get_template_array(function (temp_array) {
      if (temp_array.length != 0) {
        if (message != "") {
          for (var i = 0; i < temp_array.length; i++) {
            if (temp_array[i].indexOf(message) === 0) {
              var append_text = temp_array[i].replace(message, "");
              document.getElementById("append_seperate_text").innerHTML =
                append_text;
              break;
            }
          }
        } else {
          document.getElementById("append_seperate_text").innerText = "";
        }
      }
    });
  });

  /***********************************************************************************************************/

  function placeCaretAtEnd(el) {
    el.focus();
    if (
      typeof window.getSelection != "undefined" &&
      typeof document.createRange != "undefined"
    ) {
      var range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } else if (typeof document.body.createTextRange != "undefined") {
      var textRange = document.body.createTextRange();
      textRange.moveToElementText(el);
      textRange.collapse(false);
      textRange.select();
    }
  }

  $("#saved_templates").on("click", ".Message", function () {
    console.log("templates clicked");
    console.log("id", this.id);
    var str = this.id;
    var text;
    // data = { type: "get_body", param: this.id };
    // navigator.serviceWorker.ready.then(async function (swRegistration) {
    //   text = await swRegistration.active.postMessage(
    //     JSON.stringify(data)
    //   );
    // });
    chrome.storage.local.get(["saved_template"], function (localStorage) {
      var index = str.replace("template_", "");
      if (str.search("write_msg") != -1) {
        var index = index.replace("write_msg_", "");
        var templates = JSON.parse(localStorage.saved_template);
        navigator.serviceWorker.ready.then(function (swRegistration) {
          var result = swRegistration.sync.register("update_ui_create_msg");
        });
      } else {
        navigator.serviceWorker.ready.then(function (swRegistration) {
          var result = swRegistration.sync.register("update_ui_show_msg");
        });
        var templates = JSON.parse(localStorage.saved_template);
        scroll_down("message-list-wrapper");
      }
      text = templates[index];
      console.log(text);
      if (document.getElementById("append_text") !== null) {
        document.getElementById("append_text").innerText = "";
      }
      var message = document.getElementById("message_content").innerText;
      document.getElementById("message_content").innerText =
        message + " " + text;
      if (document.getElementById("append_seperate_text") !== null) {
        document.getElementById("append_seperate_text").innerText = "";
      }
      var message = document.getElementById(
        "message_seperate_content"
      ).innerText;
      document.getElementById("message_seperate_content").innerText =
        message + " " + text;
      dropdown_remove();
    });
  });

  $("#vm_inbox").on("click", ".vm_open_crm", function () {
    var id = this.id;
    id = id.split("vm_").join("");
    var number = id.split("_open_crm").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "check_call_hit",
          number: number,
          open_crm: "open_crm",
        })
      );
    });
  });

  function clear_input_in_settingsUI() {
    document.getElementById("sid").value = "";
    document.getElementById("token").value = "";
    document.getElementById("client_name").value = "";
    document.getElementById("api_key_1").value = "";
    document.getElementById("api_key_1_set").value = "";
    document.getElementById("agile_domain").value = "";
    document.getElementById("agile_domain_set").value = "";
    document.getElementById("api_key_2_usr").value = "";
    document.getElementById("api_key_2_usr_set").value = "";
    document.getElementById("api_key_2_key").value = "";
    document.getElementById("api_key_2_key_set").value = "";
    document.getElementById("api_key_3").value = "";
    document.getElementById("api_key_3_set").value = "";
    document.getElementById("callback_url").value = "";
    document.getElementById("callback_url_set").value = "";
    document.getElementById("domain_url").value = "";
    document.getElementById("domain_url_set").value = "";
    document.getElementById("zoho_portal_name_set").value = "";
    document.getElementById("zoho_org_id_set").value = "";
    document.getElementById("dynamic_domain_name_set").value = "";
    document.getElementById("dynamic_domain_name").value = "";
    document.getElementById("dynamic_app_id_set").value = "";
    document.getElementById("dynamic_app_id").value = "";
    document.getElementById("sugar_domain_name_set").value = "";
    document.getElementById("sugar_domain_name").value = "";
    document.getElementById("sugar_uname_set").value = "";
    document.getElementById("sugar_uname").value = "";
    document.getElementById("sugar_psw_set").value = "";
    document.getElementById("sugar_psw").value = "";
    document.getElementById("freshsales_domain_name_set").value = "";
    document.getElementById("freshsales_domain_name").value = "";
    document.getElementById("api_key_8_set").value = "";
    document.getElementById("api_key_8").value = "";
    document.getElementById("podio_app_id").value = "";
    document.getElementById("podio_app_id_set").value = "";
    document.getElementById("zendesk_name").value = "";
    document.getElementById("zendesk_name_set").value = "";
    document.getElementById("zendesk_email_set").value = "";
    document.getElementById("zendesk_email").value = "";
    document.getElementById("zendesk_password").value = "";
    document.getElementById("zendesk_password_set").value = "";
  }

  function open_advanced_settings() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_advanced_settings");
    });
    document.getElementById("number_lists").innerHTML = "";
  }
  function open_advanced_settings_state() {
    console.log("here");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_current_state");
    });
  }
  function change_number() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("update_ui_change_number");
    });
  }
  function change_default_number() {
    var number = document.getElementById("select_numbers").innerHTML;
    number = number.split('<img src="img/drop_down.png" class="drop_down">');
    console.log("number", number);
    // get_call_log();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "set_voice_url", number: number[0] })
      );
    });
  }

  /*************************************delete number from auto dialer and transfer call number *******************************************/

  $("#dialer_list").on("click", ".trash_item", function (e) {
    e.stopPropagation();
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "delete_dialer_item", param: this.id })
      );
    });
    $(this).parent().remove();
  });

  $("#spam_numbers_list").on("click", ".spam_trash", function (e) {
    e.stopPropagation();

    // Get the spam number associated with the clicked trash icon
    var spamNumber = $(this).siblings(".spam_inner_inner").text().trim();
    console.log("Spam number:", spamNumber);

    navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
            JSON.stringify({ type: "remove_spam_number", param: spamNumber })
        );
    });

    // Remove the parent container (if needed)
    $(this).parent().remove();
});


  $("#trans_num_list").on("click", ".trash_item", function (e) {
    e.stopPropagation();

    const itemId = this.id; // capture ID here (e.g., "0")

    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "delete_trans_call_item", param: itemId })
      );
    });

    $(this).parent().remove();
  });
  /************************************************Permissions and license *********************************************************************/

  function request_permission() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("get_microphone_permission");
    });
    window.open("permission.html");
  }
function sign_in_chrome() {
  // Google auth removed.
  return;
}
  function expiry_buttons() {
    var id = $(this).attr("id");
    console.log("id", id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "expiry_buttons", id: id })
      );
    });
  }

  function live_support() {
    console.log("here2")
    var id = $(this).attr("id");
    console.log("id", id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "live_support", id: id })
      );
    });
  }

  function change_log(div_id, id, text) {
    document.getElementById(div_id).style.display = "inline";
    document.getElementById(div_id).style.color = "#000000";
    document.getElementById(id).innerHTML = text;
    setTimeout(function () {
      document.getElementById(id).innerHTML = "";
      document.getElementById(div_id).style.display = "none";
    }, 3000);
  }
  $("#call_transfer_img").click(function (e) {
    console.log("call_transfer");
    e.stopPropagation();
    chrome.storage.local.get(["voice_mail_records"], function (localStorage) {
      $("#call_transfer_drop_down").empty();
      console.log("button play record oncall clicked");
      if (localStorage["voice_mail_records"] != undefined) {
        var recordings = JSON.parse(localStorage["voice_mail_records"]);
        if (Object.keys(recordings).length == 1) {
          chrome.storage.local.get(["current_voice_mail"], function (result) {
            navigator.serviceWorker.ready.then(function (swRegistration) {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "play_voice_mail_function",
                  param: result.current_voice_mail,
                })
              );
            });
          });
        } else if (Object.keys(recordings).length > 1) {
          var list = "";
          for (var key in recordings) {
            if (recordings.hasOwnProperty(key)) {
              var text = key;
              if (text.length > 13) {
                text = text.substr(0, 10) + "...";
              }
              var element = document.getElementById("call_transfer_drop_down");
              var idiv = document.createElement("div");
              idiv.innerHTML = text;
              idiv.value = recordings[key];
              idiv.id = recordings[key];
              idiv.className = "records";
              element.appendChild(idiv);
            }
          }
          element.classList.toggle("show");
        }
      } else {
        console.log("no records available");
      }
    });
  });
  $("#btn_play_record_img").click(function (e) {
    e.stopPropagation();
    chrome.storage.local.get(["voice_mail_records"], function (localStorage) {
      $("#play_record_drop_down").empty();
      console.log("button play record oncall clicked");
      if (localStorage["voice_mail_records"] != undefined) {
        var recordings = JSON.parse(localStorage["voice_mail_records"]);
        if (Object.keys(recordings).length == 1) {
          chrome.storage.local.set({voicedrop_used:"true"});
          chrome.storage.local.get(["current_voice_mail"], function (result) {
            navigator.serviceWorker.ready.then(function (swRegistration) {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "play_voice_mail_function",
                  param: result.current_voice_mail,
                })
              );
            });
          });
        } else if (Object.keys(recordings).length > 1) {
          var list = "";
          for (var key in recordings) {
            if (recordings.hasOwnProperty(key)) {
              var text = key;
              if (text.length > 13) {
                text = text.substr(0, 10) + "...";
              }
              var element = document.getElementById("play_record_drop_down");
              var idiv = document.createElement("div");
              idiv.innerHTML = text;
              idiv.value = recordings[key];
              idiv.id = recordings[key];
              idiv.className = "records";
              element.appendChild(idiv);
            }
          }
          element.classList.toggle("show");
        }
      } else {
        console.log("no records available");
      }
    });
  });

  $("#play_record_drop_down").on("click", ".records", function () {
    console.log("play_record_drop_down");
    var option = this.id;
    console.log("play_record_drop_down  selection:" + option);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "play_voice_mail_function", param: option })
      );
    });
  });
  $("#recent_log").on("click", ".open_crm_inlog", function (e) {
    e.stopPropagation();
    console.log(this.id, "open_crm");
    var id = this.id.split("vm").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "check_call_hit",
          number: id,
          open_crm: "open_crm",
        })
      );
    });
  });

  $("#recent_log").on("click", ".open_crm_inlog_in", function (e) {
    e.stopPropagation();
    console.log(this.id, "open_crm");
    var id = this.id.split("vm").join("");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "check_call_hit",
          number: id,
          open_crm: "open_crm",
        })
      );
    });
  });

  $("#recent_log").on("click", ".block", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });
  $("#recent_log").on("click", ".block_crm", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });
  $("#recent_log").on("click", ".block3", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });

  $("#recent_log").on("click", ".block1", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });
  $("#recent_log").on("click", ".block1_crm", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });

  $("#recent_log").on("click", ".block2", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });

  $("#recent_log").on("click", ".block2_crm", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "add_number_spam",
          number: id,
        })
      );
    });
  });

  $("#recent_log").on("click", ".unblock", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "remove_spam_number",
          param: id,
        })
      );
    });
  });

  $("#recent_log").on("click", ".unblock_crm", function (e) {
    e.stopPropagation();
    var id = this.id.split("vm").join("");
    console.log(id);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "remove_spam_number",
          param: id,
        })
      );
    });
  });
  function submit_feedback() {
    var feedback = document.getElementById("feedback_message").value;
    document.getElementById("log_div_black").style.bottom = "45%";
    if (document.getElementById("enter_email").style.display == "inline") {
      email = document.getElementById("user_mail").value.trim();
      if (email == "") {
        document.getElementById("enter_email").style.borderBottom =
          "1px solid #D10000";
        change_log(
          "log_div_black",
          "log_black",
          "Please enter email to contact"
        );
        document.getElementById("user_mail").focus();
      } else {
        console.log("123", validateEmail(email));
        if (validateEmail(email)) {
          console.log("456", validateEmail(email));
          navigator.serviceWorker.ready.then(function (swRegistration) {
            swRegistration.active.postMessage(
              JSON.stringify({
                type: "submit_feedback",
                feedback: feedback,
                email: email,
              })
            );
          });
        } else
          change_log(
            "log_div_black",
            "log_black",
            "Please enter correct email address"
          );
      }
    } else {
      navigator.serviceWorker.ready.then(function (swRegistration) {
        swRegistration.active.postMessage(
          JSON.stringify({ type: "submit_feedback", feedback: feedback })
        );
      });
    }
  }
  // $("input").on("keyup", function (e) {
  //   document.getElementById("save_audio").style.backgroundColor = "#2C74FD";
  // });

  function validateEmail(email) {
    var re =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  function cid_enable() {
    document.getElementById("cid_enable").style.display = "inline";
    document.getElementById("cid_disable").style.display = "none";
    chrome.storage.local.set({ cid: "true" });
  }
  function cid_disable() {
    document.getElementById("cid_disable").style.display = "inline";
    document.getElementById("cid_enable").style.display = "none";
    chrome.storage.local.set({ cid: "false" });
  }
  function cid_inbound_enable() {
    console.log("enable");
    chrome.storage.local.get(["verified_number"], function (result) {
      if (result["verified_number"] == "false") {
        document.getElementById("cid_inbound_enable").style.display = "inline";
        document.getElementById("cid_inbound_disable").style.display = "none";
        chrome.storage.local.set({ change_inbound_number: "true" });
      }
    });
  }
  function cid_inbound_disable() {
    console.log("disable");
    document.getElementById("cid_inbound_disable").style.display = "inline";
    document.getElementById("cid_inbound_enable").style.display = "none";
    chrome.storage.local.set({ change_inbound_number: "false" });
  }
  function cid_inbound_enable_set() {
    chrome.storage.local.get(["verified_number"], function (result) {
      if (result["verified_number"] == "false") {
        document.getElementById("cid_inbound_enable_set").style.display =
          "inline";
        document.getElementById("cid_inbound_disable_set").style.display =
          "none";
        chrome.storage.local.set({ change_inbound_number: "true" });
      }
    });
  }
  function cid_inbound_disable_set() {
    document.getElementById("cid_inbound_disable_set").style.display = "inline";
    document.getElementById("cid_inbound_enable_set").style.display = "none";
    chrome.storage.local.set({ change_inbound_number: "false" });
  }
  function direct_cid() {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var result = swRegistration.sync.register("direct_cid");
    });
  }
  /**********************************************Enterprise agent to agent calling **********************************************/
  $("#present_status").on("click", ".import_item", function () {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      var number_to_call = this.id;
      console.log(number_to_call);
      if (connection != undefined && connection._status == "open") {
        document.getElementById("call_trans_num").value = number_to_call;
        swRegistration.sync.register("update_ui_call_transfer");
      } else {
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "call",
            to_phone_number: to_number,
            from_user: "from_voicemail",
          })
        );
      }
    });
  });

  $("#trans_nums").on("click", ".hangup_trans_call", function () {
    var trans_sid = this.id;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "hangup_transcall", trans_sid: trans_sid })
      );
    });
  });

  function create_subaccount() {
    var area_code = document.getElementById("input_area_code").value;
    // register_subaccount(area_code);
    console.log("area_code", area_code);
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({ type: "get_avail_numbers_list", area_code: area_code })
      );
    });
  }
  function purchase_number() {
    var select_pur_num = document.getElementById("select_pur_num").innerHTML;
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "purchase_number",
          select_pur_num: select_pur_num,
        })
      );
    });
  }

  function hide_view(view_id) {
    if ($("#" + view_id).length > 0)
      document.getElementById(view_id).style.display = "none";
  }
  function show_view(view_id) {
    if ($("#" + view_id).length > 0) {
      if (
        view_id != "enable_vm_btn" &&
        view_id != "alert_incoming_sms" &&
        view_id != "alert_incoming_vm" &&
        view_id != "general_settings"
      ){
        if(view_id=="disable_sms"){
          document.getElementById(view_id).style.display = "flex";
        }
        else if(view_id=="not_open_msg" || view_id=="not_open_vm"){
          document.getElementById(view_id).style.display = "";
        }
        else{
          document.getElementById(view_id).style.display = "inline";
        }
      }
      else if (view_id == "enable_vm_btn")
        document.getElementById(view_id).style.display = "-webkit-inline-box";
      else if (
        view_id == "alert_incoming_sms" ||
        view_id == "alert_incoming_vm"
      )
        document.getElementById(view_id).style.display = "block";
      else if (view_id == "general_settings") {
        document.getElementById(view_id).style.display = "block";
        document.getElementById(view_id).style.overflowY = "auto";
        document.getElementById(view_id).style.overflowX = "hidden";
        document.getElementById(view_id).style.height = "calc(100% - 60px)";
      }
    }
  }
  function update_bg_CRM(
    crm_type,
    domain_url,
    first_param,
    second_param,
    third_param,
    fourth_param,
    update_or_set
  ) {
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "save_crm_to_database",
          crm_type: crm_type,
          domain_url: domain_url,
          first_param: first_param,
          second_param: second_param,
          third_param: third_param,
          fourth_param: fourth_param,
          update_or_set: update_or_set,
        })
      );
      var result = swRegistration.sync.register(
        "clear_settings_temp_variables"
      );
      chrome.storage.local.remove([
        "callback_url",
        "domain_url",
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
        "crm_type",
        "Customer_status",
        "presence_status",
        "setup_finished",
        "vm_greeting",
        "cid",
      ]);
      console.log("crm_type", crm_type);
      chrome.storage.local.set({ crm_type: crm_type });
      /*for (var key in localStorage){
	     check_number(key);
	  }*/
      numbers_array = [];
      switch (crm_type) {
        case "nil":
          if (first_param != "") {
            chrome.storage.local.set({ callback_url: first_param });
          }
          if (second_param != "") {
            chrome.storage.local.set({ notes_url: second_param });
          }
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "sendAnalyticsUsage",
              param: "Manual_domain" + domain_url,
            })
          );
          break;
        case "1":
          chrome.storage.local.set({ api_key_1: window.btoa(first_param) });
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "sendAnalyticsUsage",
              param: "Insightly_crm",
            })
          );
          break;
        case "2":
          chrome.storage.local.set({
            api_key_2: window.btoa(first_param),
            agile_domain: second_param,
          });
          swRegistration.active.postMessage(
            JSON.stringify({ type: "sendAnalyticsUsage", param: "Agile_crm" })
          );
          break;
        case "3":
          chrome.storage.local.set(
            { hubspot_portal_id: first_param, domain_url: domain_url },
            function () {
              window.open(
                "https://app.hubspot.com/oauth/authorize?client_id=6400c474-f38b-485b-ba2f-ef478df235c5&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/hubspot_access_token.php&scope=crm.objects.contacts.read%20crm.objects.contacts.write%20crm.schemas.contacts.read"
              );
            }
          );
          sendAnalyticsUsage("Hubspot_crm");
          break;
        case "4":
          chrome.storage.local.set(
            { salesforce_owner_id: first_param, domain_url: domain_url },
            function () {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "sendAnalyticsUsage",
                  param: "Salesforce_crm",
                })
              );
              window.open(
                "https://login.salesforce.com/services/oauth2/authorize?response_type=code&client_id=3MVG9KsVczVNcM8w8dC6ooxPNHx1fYG2fAKk3tG.T_qnbSkIR.ATvjp52_cCM58iacZHhAzM.KU9GjsC93sNZ&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Ftwilio_call_ext_server%2Fsalesforce_oauth.php"
              );
            }
          );
          break;
        case "5":
          if (first_param !== null) {
            chrome.storage.local.set({
              zoho_portal_name: first_param,
              zoho_org_id: second_param,
            });
          }
          chrome.storage.local.set({ domain_url: domain_url }, function () {
            get_zoho_access_token_url =
              "http://localhost:3000/twilioid/twilio_call_ext_server/get_access_token.php";
            swRegistration.active.postMessage(
              JSON.stringify({ type: "sendAnalyticsUsage", param: "Zoho_crm" })
            );
            window.open(
              "https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.READ,ZohoCRM.modules.WRITE&client_id=1000.R0KSONSERUZT96599IVJ612DSVCUX8&response_type=code&access_type=offline&redirect_uri=" +
                get_zoho_access_token_url +
                "&prompt=consent"
            );
          });
          break;
        case "6":
          chrome.storage.local.set(
            { dynamic_app_id: first_param, domain_url: domain_url },
            function () {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "sendAnalyticsUsage",
                  param: "Dynamic_crm",
                })
              );
              window.open(
                "https://login.microsoftonline.com/common/oauth2/authorize?response_type=code&client_id=2f786559-7f7b-447a-a38b-c6d64c343952&resource=https://" +
                  domain_url +
                  "/&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/dynamic_crm_api.php"
              );
            }
          );
          break;
        case "7":
          chrome.storage.local.set(
            {
              sugar_uname: first_param,
              sugar_psw: second_param,
              domain_url: domain_url,
            },
            function () {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "sendAnalyticsUsage",
                  param: "Sugar_crm",
                })
              );
              get_sugar_crm_token(domain_url, first_param, second_param);
            }
          );
          break;
        case "8":
          chrome.storage.local.set({ api_key_8: first_param });
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "sendAnalyticsUsage",
              param: "Freshsales_crm",
            })
          );
          break;
        case "9":
          chrome.storage.local.set(
            { podio_app_id: first_param, domain_url: domain_url },
            function () {
              swRegistration.active.postMessage(
                JSON.stringify({
                  type: "sendAnalyticsUsage",
                  param: "Podio_crm",
                })
              );
              window.open(
                "https://podio.com/oauth/authorize?client_id=auto-dialer-q3157z&redirect_uri=http://localhost:3000/twilioid/twilio_call_ext_server/podio_access_token.php&scope=SCOPE_STRING"
              );
            }
          );
          break;
        case "10":
          chrome.storage.local.set({
            zendesk_email_add: first_param,
            zendesk_password: second_param,
          });
          swRegistration.active.postMessage(
            JSON.stringify({ type: "sendAnalyticsUsage", param: "Zendesk" })
          );
          break;
        case "11":
          chrome.storage.local.set({ api_key_11: first_param });
          swRegistration.active.postMessage(
            JSON.stringify({
              type: "sendAnalyticsUsage",
              param: "Followupboss",
            })
          );
          break;
        case "12":
          chrome.storage.local.set({ api_key_12: first_param });
          swRegistration.active.postMessage(
            JSON.stringify({ type: "sendAnalyticsUsage", param: "Pipedrive" })
          );
          break;
        case "13":
          chrome.storage.local.set({ api_key_13: first_param });
          swRegistration.active.postMessage(
            JSON.stringify({ type: "sendAnalyticsUsage", param: "Monday" })
          );
          break;
        default:
          break;
      }
      if (domain_url != "") {
        console.log("domain_url", domain_url);
        chrome.storage.local.set({ domain_url: domain_url });
      }
      if (update_or_set == "update") {
        var result = swRegistration.sync.register("update_ui_settings");
      } else if (update_or_set == "update_now") {
      } else {
        var result = swRegistration.sync.register("update_ui_ask_general");
        swRegistration.active.postMessage(
          JSON.stringify({
            type: "update_user_action",
            param1: "ask_url",
            param2: "setting crm :" + crm_type,
          })
        );
      }
    });
  }
  function save_templates(body) {
    // sendAnalyticsUsage("Saving_templates");
    navigator.serviceWorker.ready.then(function (swRegistration) {
      swRegistration.active.postMessage(
        JSON.stringify({
          type: "sendAnalyticsUsage",
          param: "Saving_templates",
        })
      );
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
          chrome.storage.local.set({
            saved_template: JSON.stringify(templates),
          });
        }
      });
    });
  }
  function change_audio_src(audio_id, src_id, src_value) {
    if (
      document.getElementById(audio_id) != null &&
      document.getElementById(src_id) != null
    )
      document.getElementById(src_id).src = src_value;
    document.getElementById(audio_id).load();
  }

});
