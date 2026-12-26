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
  internalError: ['خطای داخلی سرور', 'Internal server error'],
} as const;

export type ErrorKey = keyof typeof messages;

export function errorText(key: ErrorKey, persian = true): string {
  return messages[key][persian ? 0 : 1];
}
