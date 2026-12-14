// 仅分析活动页的状态响应。无网络调用，不读取请求或响应头。
(function () {
  const title = '中国移动 · 签到有礼';
  const key = 'cmcc.gift.last.v1';
  const [mode, observe, link, hour, minute] = (typeof $argument === 'string' ? $argument : 'panel|0|0|9|0').split('|');
  const enabled = observe === '1';
  const clock = String(hour).padStart(2,'0') + ':' + String(minute).padStart(2,'0');
  const time = new Date(Date.now() + 8 * 3600000).toISOString();
  const day = time.slice(0,10).replace(/-/g,'');
  const hm = time.slice(11,16);
  let result = {};
  try {
    if (mode === 'status' && !enabled) return;
    let prev = {};
    if (enabled) {
      try { prev = JSON.parse($persistentStore.read(key) || '{}') || {}; } catch (_) {}
    }
    const current = prev.day === day;
    const confirmed = current && prev.state === '1';
    if (mode === 'status') {
      let state = '?', count = '';
      try {
        const json = JSON.parse($response.body);
        const data = json.data;
        if (json.success === true && json.code === 'SUCCESS' && data && Array.isArray(data.markstatus)) {
          const row = data.markstatus.find(x => x && String(x.date) === day);
          if (row && /^[01]$/.test(String(row.status))) {
            state = String(row.status);
            const total = data.userinfo && data.userinfo.accumulateTimes;
            if (/^\d{1,6}$/.test(String(total))) count = String(total);
          }
        }
      } catch (_) {}
      const saved = $persistentStore.write(JSON.stringify({day, hm, state, count}), key);
      if (!current || prev.state !== state) {
        const label = state === '1' ? '今日已签到' : state === '0' ? '今日尚未签到' : '未能确认签到状态';
        const detail = state === '1' ? (count ? '累计签到 ' + count + ' 次' : '活动页已确认') : state === '0' ? '请在活动页点签到。' : '请以活动页为准，检查登录后重新进入。';
        $notification.post(title, label, detail + (saved === false ? '（未能保存状态）' : ''));
      }
    } else if (mode === 'remind') {
      const options = link === '1' ? {action:'open-url', url:'https://wx.10086.cn/qwhdhub/qwhdmark/1021122301'} : {};
      if (!confirmed) $notification.post(title, '签到提醒', link === '1' ? '点此尝试打开活动页，或在中国移动 App 中手动签到。' : '请打开中国移动 App，进入「签到有礼」手动签到。', options);
    } else if (!enabled) {
      result = {title,content:'每日 ' + clock + ' 提醒（设备时间）\n状态识别已关闭',style:'info'};
    } else {
      const message = confirmed ? '已签到' : current && prev.state === '0' ? '上次查看时尚未签到' : '待确认，请重新打开活动页';
      const count = confirmed && prev.count ? ' · 累计 ' + prev.count + ' 次' : '';
      result = {title, content: time.slice(5,10) + ' ' + message + count + (current ? '\n最近查看 ' + prev.hm + '（北京时间）' : ''), style: confirmed ? 'good' : 'info'};
    }
  } catch (_) {
    if (mode === 'panel') result = {title,content:'读取失败，请查看活动页',style:'alert'};
  } finally { $done(result); }
})();
