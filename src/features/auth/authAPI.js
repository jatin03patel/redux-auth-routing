export function fakeLogin(email) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, user: email });
    }, 500);
  });
}
