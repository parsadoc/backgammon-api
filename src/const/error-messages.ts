/// Persian for players in Iran, English for everyone else.
const messages = {
  invalidToken: ['نشست شما معتبر نیست', 'Your session is not valid'],
  deviceRequired: ['شناسه دستگاه لازم است', 'Device id is required'],
  emailRequired: ['ایمیل معتبر نیست', 'The email is not valid'],
  userNotFound: ['کاربر پیدا نشد', 'User not found'],
  usernameNotFound: ['این نام کاربری پیدا نشد', 'No player has this username'],
  friendSelf: ['نمی‌توانید خودتان را اضافه کنید', 'You cannot add yourself'],
  alreadyFriends: ['این بازیکن در لیست دوستان شماست', 'Already in your friends'],
  notFriends: ['این بازیکن در لیست دوستان شما نیست', 'Not in your friends'],
  badMatchLength: ['نوع مسابقه معتبر نیست', 'Unknown match length'],
  usernameInvalid: [
    'نام کاربری باید با حرف شروع شود و ۳ تا ۲۰ حرف انگلیسی، عدد یا _ باشد',
    'Username must start with a letter and be 3 to 20 letters, digits, or _',
  ],
  usernameReserved: ['این نام کاربری رزرو شده است', 'This username is reserved'],
  usernameTaken: ['این نام کاربری گرفته شده است', 'This username is taken'],
  cubeMismatch: [
    'انتخاب دبل شما با این بازیکن یکی نیست',
    'Your double choice does not match this player',
  ],
  avatarInvalid: ['عکس پروفایل معتبر نیست', 'The profile photo is not valid'],
  internalError: ['خطای داخلی سرور', 'Internal server error'],
} as const;

export type ErrorKey = keyof typeof messages;

export function errorText(key: ErrorKey, persian = true): string {
  return messages[key][persian ? 0 : 1];
}
