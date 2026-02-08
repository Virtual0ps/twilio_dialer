# Twilio Dialer Extension Review (Dev Server Migration Notes)

## Overview
This Chrome extension provides a Twilio-powered softphone with click‑to‑call, SMS, voicemail, CRM lookups, and logging. The current frontend code targets a PHP backend (historically hosted on `twilioid.com`), and stores state in `chrome.storage.local`. The migration goal is to stand up a Node.js dev server on `http://localhost:3000` that mirrors the PHP endpoints for local testing.

Key runtime parts:
1. `new_bg.js` (service worker): core state machine, Twilio device control, alarms, CRM integration, and backend calls.
2. `new_popup.js`: popup UI, settings, and user actions.
3. `js/content.js`: content script for CRM pages, OAuth callbacks, and click‑to‑call.
4. `offscreen/offscreen.js`: offscreen document for WebRTC/audio handling.
5. `manifest.json`: MV3 configuration, content script injection.

## High-Level Flow
1. **Install**
   - On install, opens `welcome/welcome.html` to request media permissions.
2. **License & State**
   - `new_bg.js` checks license status on startup and periodically (`checkLicenseExpiry()`).
   - License and user identity state drives UI state in the popup and availability of calling features.
3. **Token / Twilio Device**
   - Background requests a capability token from the backend (`chrom_ext_token.php`).
   - Token is sent to content script to initialize the Twilio WebRTC client.
4. **Calls & SMS**
   - Calls are initiated/controlled from popup or content script.
   - Call/SMS logs and voicemail are fetched from backend endpoints.
5. **CRM Integrations**
   - OAuth grant flows are handled via popup + content script.
   - Background exchanges grant tokens for access tokens via backend endpoints.
   - Contacts and notes are synced directly with third‑party CRM APIs from the extension.
6. **Telemetry / Analytics**
   - Google Analytics (legacy) event calls from background.

## Storage Keys (non‑exhaustive)
Stored in `chrome.storage.local` and used across background/popup/content:
- `sid`, `authtoken`, `identity`, `token`, `twilio_number`, `from_number`
- `registered`, `Customer_status`, `license_expiry`, `twiliocallislicensed`
- CRM keys: `crm_type`, `domain_url`, `podio_app_id`, `hubspot_portal_id`,
  `salesforce_owner_id`, `*access_token`, `*refresh_token`, `*instance_url`
- Voicemail/SMS: `voicemails_num`, `new_msg_nums`, `alert_sms`, `alert_vm`

## Background Service Worker (`new_bg.js`)
Main responsibilities:
- **State machine**: `state` values like `ready`, `dialing`, `incoming`, `license_expired`, `chrome_sign_in`.
- **License checks**: calls backend for license status and expiry.
- **Token lifecycle**: fetches Twilio capability tokens, refreshes on expiry.
- **Inbound/outbound call handling**: sets voice URLs, manages Twilio device events.
- **Voicemail/SMS**: fetches logs, updates UI state, sends messages via backend.
- **CRM**: exchanges OAuth grant codes, queries/updates CRM contacts and notes.
- **Alarms**: periodic checks for new SMS/voicemail and presence status.

## Popup (`new_popup.js`)
Main responsibilities:
- User login / activation / license flow.
- Settings: caller ID, voicemail settings, SMS enable/disable.
- CRM setup (OAuth launch, domain config, API keys).
- Triggering background actions via `chrome.runtime.sendMessage`.

## Content Script (`js/content.js`)
Main responsibilities:
- Detects OAuth redirects and forwards grant codes to background.
- Click‑to‑call UI and modal injection.
- Page‑based CRM highlighting and call actions.

## Offscreen (`offscreen/offscreen.js`)
Handles WebRTC audio playback and call media handling in MV3 offscreen context.

## Backend Endpoints (PHP → Node)
The extension expects the following PHP‑style endpoints. Node stubs are provided under `server/routes/`:

Base path (both are supported):
- `/twilioid/twilio_call_ext_server/…`
- `/twilio_call_ext_server/…`

Endpoints:
- `get_call_log.php` – fetch call history
- `get_sms_log.php` – fetch SMS history
- `get_single_msg.php` – fetch a single message body
- `get_vm_list.php` – voicemail list
- `delete_vm.php` – delete voicemail
- `send_msg.php` – send SMS
- `chrom_ext_token.php` – Twilio capability token (key for calls)
- `update_contact.php` – update local contact after call/lookup
- `get_available_twilio_numbers.php` – list purchasable numbers
- `set_voice_url.php` – set Twilio voice webhook
- `set_sms_url.php` – set Twilio SMS webhook
- `extensionexpired.php` – license expiry handling
- `user_actions.php` – analytics/events
- `get_latest_voice_mail_record.php` – voicemail record
- `change_child_call_url.php` – update child call/voicemail URL
- `get_access_token.php` – Zoho OAuth exchange
- `podio_access_token.php` – Podio OAuth exchange
- `hubspot_access_token.php` – HubSpot OAuth exchange
- `dynamic_crm_api.php` – dynamic CRM OAuth exchange
- `salesforce_oauth.php` – Salesforce OAuth exchange
- `license/checkLicenseExpiry_inDB.php` – license status & expiry
- `license/get_sid_token.php` – returns SID/token for enterprise login
- `license/check_test_code_license.php` – test license flow
- `license/save_code.php` – save license/activation code
- `license/get_token.php` – token retrieval by license
- `license/show_agent_settings.php` – return feature flags/settings
- `track_ip.php` – telemetry
- `youtube_video.php` – tutorial link
- `freshsales_write_crm_notes.php` – CRM note sync
- `save_crm_to_database.php` – store CRM settings/metadata
- `record_set.php` – recording settings
- `privacy_policy.php` – policy content
- `check_already_exist.php` – check if user already exists
- `call_transfer_warm.php`, `call_transfer.php`, `add_conf.php`, `hangup_trans_call.php`
- `live_support_email.php`
- `subacc_dialer/data_request_subacc.php` (query: `action=reg_subaccount|purchase_number`)
- `get_stripe_license.php` – billing
- `create_token_for_dialer.php`
- `emial_notdelete.php` – email retention check
- `get_spamnumbers.php`, `add_spamnumbers.php`, `remove_spamnumbers.php`
- `get_contact_in_crm.php` (query: `mobile_number=`)
- `get_presence_status.php` (query: `activation_code=`)

Other routes used by the extension:
- `/twilioid/TwilioCall_help/help.php`
- `/dialer/for_chrome.php`
- `/dialer/`
- `/feedback` and `/api/feedback-handler`
- `/support`, `/billing`, `/main-page/`
- `/twilio_call_ext_server/payment/`

## Node Dev Server Notes
`server/` contains an Express app with one file per endpoint:
- Each file under `server/routes/` registers its endpoint.
- All endpoints currently return stub JSON/HTML and echo method/query/body.
- To finish the migration, replace stub responses with real logic that mirrors the original PHP outputs.

## Plan of Action (Migration)
1. Confirm response shapes for each endpoint by instrumenting the extension or inspecting the legacy PHP server.
2. Implement real logic in Node handlers (auth, Twilio REST calls, DB reads/writes, CRM token exchanges).
3. Add persistence (Mongo/Postgres/SQLite) for licenses, settings, logs.
4. Replace hard‑coded URLs with a single config constant (e.g., `BASE_URL`) for easier env switching.
5. Run end‑to‑end testing with a Twilio test account and CRM sandbox accounts.

## Current Status (Dev Ready)
- URLs updated to `http://localhost:3000`.
- Node dev server scaffolded with stub handlers for all known endpoints.
- Extension should load and hit local endpoints for local testing.

## Known Gaps / TODO
- Real backend behavior and DB schemas are unknown; stubbed responses will not satisfy all UI paths.
- OAuth token exchange handlers need full implementation (client secrets, token refresh storage).
- Twilio token generation endpoint (`chrom_ext_token.php`) needs server‑side Twilio SDK.

