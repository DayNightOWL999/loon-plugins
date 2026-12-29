// 朴朴超市去广告（基于 2026-12-29 抓包 captureId=516 的字段证据）
// 处理面：开屏(region 50) / 边缘悬浮(region 90 + floating_layer)
(function () {
  var url = $request.url;
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }

  if (/\/client\/marketing\/advertisement\/v1/.test(url)) {
    // 50=开屏(1080x2240) 90=边缘小图(120x150)
    var drop = { 50: true, 90: true };
    if (Array.isArray(obj.data)) {
      obj.data = obj.data.filter(function (region) {
        if (drop[region.region_code]) return false;
        if (Array.isArray(region.positions)) {
          region.positions = region.positions.filter(function (pos) {
            return !drop[pos.code] && !drop[pos.component_code];
          });
        }
        return true;
      });
    }
  } else if (/\/client\/marketing\/strategy\/floating_layer\//.test(url)) {
    obj.data = null;
  } else {
    $done({}); return;
  }
  $done({ body: JSON.stringify(obj) });
})();
