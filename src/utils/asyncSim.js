export const simulateServerDelay = (data, delayMs = 600) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data?.title?.toUpperCase() === 'ERROR') {
        reject(new Error('Simulasi gagal terhubung ke server!'));
      } else {
        resolve(data);
      }
    }, delayMs);
  });
};