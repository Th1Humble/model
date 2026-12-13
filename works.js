// 新作品追加在末尾，首页和路由按最新作品优先的顺序读取。
const works = [
  {
    id: 'pelagic',
    title: '浮息',
    subtitle: 'Pelagic Nocturne',
    model: '6.2astra',
    page: './pelagic.html',
    cover: './covers/pelagic.webp',
  },
  {
    id: 'horizon',
    title: '视界之外',
    subtitle: 'Beyond the Horizon',
    model: '6.2astra',
    page: './视界之外.html',
    cover: './covers/horizon.webp',
  },
  {
    id: 'shanshui',
    title: '字里山河 · 游卷',
    subtitle: 'Landscapes in Verse',
    model: '6.2astra',
    page: './shanshui.html',
    cover: './covers/shanshui.webp',
  },
].reverse();
