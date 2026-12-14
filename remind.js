(() => {
  const link = typeof $argument === 'string' && $argument.trim().toLowerCase() === 'true';
  const options = link ? {
    action: 'open-url',
    url: 'https://wx.10086.cn/qwhdhub/qwhdmark/1021122301'
  } : {};
  try {
    $notification.post('中国移动 · 签到提醒', '签到有礼', link
      ? '点此尝试打开活动页，手动签到。如果页面打不开，请使用中国移动 App。'
      : '请打开中国移动 App，进入「签到有礼」手动签到。今天已签可忽略。', options);
  } finally {
    $done();
  }
})();
