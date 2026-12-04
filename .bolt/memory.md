# Project memory

## Product intent & audience

- Arabic-language educational/community platform ("Whacka") with three main sections: الرئيسية (Home), الدروس (Lessons), الغرف (Rooms).
- Requires authenticated access: only registered users (email + password via Supabase) may view any content. Anonymous visitors must see the login screen immediately and never load main content.
- A prior version of the platform's app files was missing/empty; the platform was rebuilt from scratch with the new auth system. User may need Version History to recover older content.

## Brand personality & voice

- Arabic-first, RTL interface; friendly, clear, and reassuring tone.
- All user-facing error and status messages in Arabic (e.g. "البريد أو كلمة المرور غير صحيحة").

## Visual design & UX direction

- Dedicated full-screen login/signup page (not a popup/modal), with two tabs: "تسجيل الدخول" and "إنشاء حساب".
- Mobile-first and cross-browser responsive; smooth on all phones.
- Post-login shell: tabbed navigation (الرئيسية، الدروس، الغرف) with a "خروج" (logout) button.
- Auth UX patterns: inline Arabic validation messages (e.g. min 6-character password), loading states during auth operations.

## Decisions, constraints & rationale

- Supabase email/password auth is the identity backend; sessions persist across app reopenings.
- Content protection is enforced at the data-loading level (content not fetched for unauthenticated users), not merely hidden visually.
- The Whacka default login popup was removed entirely; replaced by a custom in-platform auth page.

## Open questions & assumptions

- Assumed original platform content (lessons, rooms) is recoverable or being recreated; rebuilt app may not match the previous content.
- Password policy set at minimum 6 characters (Supabase default); confirm if stricter rules are wanted.
- No email verification/password-reset flow mentioned yet — may be needed.