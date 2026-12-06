export function simulasiLoading(milidetik) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milidetik);
  });
}