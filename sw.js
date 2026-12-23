/* eslint-disable no-restricted-globals */
/**
 * 架构 100 · 通关自习室 Service Worker
 * 由 scripts/build-pwa.mjs 在构建后生成 dist/sw.js（版本号由全部构建产物哈希得出）。
 *
 * 策略：
 * - 安装时预缓存核心页面、核心脚本/样式、图标与搜索索引；
 * - 页面导航：缓存优先，未命中走网络并回填缓存；断网时回退 offline.html；
 * - 同源静态资源：缓存优先，未命中走网络并回填缓存；
 * - 全站离线包：由用户在学习台主动触发，逐日下载并缓存全部 100 天内容；
 * - 新版本不自动接管页面，由页面弹出更新条，用户点击后 skipWaiting 再刷新。
 */

const VERSION = "68208a215ed6"
const PRECACHE = ["","404.html","access/route-map.json","assets/404.html-elsCl6GL.js","assets/access-core-4V7RgOSQ.js","assets/app-DeLOE1vQ.js","assets/D001-CkeacouM.js","assets/docs-BR1NJuBH.js","assets/formula-CdBjAepu.js","assets/guide-CGRQ7CtP.js","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/map-FuQEYQ5p.js","assets/plan-Z7cOOdXw.js","assets/plugin-vue_export-helper-BDNMzG2s.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/style-BxdYlkeG.css","assets/wrong-BhkB2_Hl.js","favicon.svg","formula.html","guide.html","index.html","manifest.webmanifest","map.html","offline.html","plan.html","pwa/apple-touch-icon.png","pwa/icon-192.png","pwa/icon-512.png","pwa/icon-maskable-512.png","search-index.json","wrong.html"]
const OFFLINE_PACK = [["404.html",13910],["access/route-map.json",3151],["assets/404.html-elsCl6GL.js",396],["assets/access-core-4V7RgOSQ.js",45951],["assets/app-DeLOE1vQ.js",650575],["assets/D001-CkeacouM.js",64969],["assets/docs-BR1NJuBH.js",352],["assets/formula-CdBjAepu.js",326182],["assets/guide-CGRQ7CtP.js",21533],["assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",28076],["assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",6912],["assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",6908],["assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",11348],["assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",11316],["assets/KaTeX_Main-Bold-Cx986IdX.woff2",25324],["assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",16780],["assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",16988],["assets/KaTeX_Main-Regular-B22Nviop.woff2",26272],["assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",16400],["assets/KaTeX_Math-Italic-t53AETM-.woff2",16440],["assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",12216],["assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",12028],["assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",10344],["assets/KaTeX_Script-Regular-D3wIWfF6.woff2",9644],["assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",5468],["assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",5208],["assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",4928],["assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",13568],["assets/map-FuQEYQ5p.js",10185],["assets/plan-Z7cOOdXw.js",368],["assets/plugin-vue_export-helper-BDNMzG2s.js",84],["assets/rolldown-runtime-BLXQ4ufn.js",779],["assets/style-BxdYlkeG.css",176915],["assets/wrong-BhkB2_Hl.js",363],["favicon.svg",467],["formula.html",338258],["guide.html",35607],["index.html",13484],["manifest.webmanifest",2014],["map.html",24135],["offline.html",6660],["plan.html",196776],["pwa/apple-touch-icon.png",4025],["pwa/icon-192.png",5467],["pwa/icon-512.png",15570],["pwa/icon-maskable-512.png",12133],["search-index.json",41111],["wrong.html",13728],["days/D001.html",149071],["quiz/D001.json",14035],["days/D002.html",444315],["quiz/D002.json",53750],["assets/D002-E-yzMHd5.js",360084],["days/D003.html",247450],["quiz/D003.json",23823],["assets/D003-CoFFozuA.js",163975],["days/D004.html",271298],["quiz/D004.json",19642],["assets/D004-9VCIknNK.js",187087],["days/D005.html",196465],["quiz/D005.json",18290],["assets/D005-Cud4oe8O.js",112117],["days/D006.html",89294],["assets/D006-B5M60H4M.js",465],["days/D007.html",89320],["assets/D007-3JJ6QiEJ.js",503],["days/D008.html",89292],["assets/D008-CdAUexad.js",513],["days/D009.html",89348],["assets/D009-D8rmlMho.js",477],["days/D010.html",89333],["assets/D010-DUWH2X77.js",495],["days/D011.html",89280],["assets/D011-BF22jGmc.js",465],["days/D012.html",89283],["assets/D012-CO11BbRv.js",489],["days/D013.html",89316],["assets/D013-q10wd7X-.js",477],["days/D014.html",89317],["assets/D014-CRZ4cC-7.js",465],["days/D015.html",89341],["assets/D015-CcmuOGzS.js",503],["days/D016.html",89316],["assets/D016-Dj5Qjb03.js",483],["days/D017.html",89286],["assets/D017-CbOsbzWm.js",435],["days/D018.html",89281],["assets/D018-i0us1DNm.js",495],["days/D019.html",89290],["assets/D019-bqhaooAF.js",483],["days/D020.html",89305],["assets/D020-COQgDDPj.js",471],["days/D021.html",89297],["assets/D021-D5cMKV7i.js",459],["days/D022.html",89310],["assets/D022-DUgqI5Y6.js",475],["days/D023.html",89320],["assets/D023-CVxUQPpV.js",477],["days/D024.html",89333],["assets/D024-DUa77Sf5.js",487],["days/D025.html",89379],["assets/D025-BO_faUvf.js",491],["days/D026.html",89388],["assets/D026-D_-UWJ80.js",549],["days/D027.html",89720],["assets/D027-SOnHjjH8.js",447],["days/D028.html",89695],["assets/D028-h4gwK7-V.js",469],["days/D029.html",89304],["assets/D029-CxGudwPK.js",477],["days/D030.html",89725],["assets/D030-9pdAVdoX.js",461],["days/D031.html",89704],["assets/D031-Dg8GlQD5.js",445],["days/D032.html",89724],["assets/D032-BZZgzG7k.js",447],["days/D033.html",89758],["assets/D033-iytmBDhC.js",489],["days/D034.html",89289],["assets/D034-iThyfhJD.js",483],["days/D035.html",89717],["assets/D035-DJqi4TH2.js",477],["days/D036.html",89721],["assets/D036-DNde-Tdv.js",459],["days/D037.html",89299],["assets/D037-BEneJAyY.js",501],["days/D038.html",89737],["assets/D038-DedM2odc.js",477],["days/D039.html",89728],["assets/D039-f1QMMsZC.js",477],["days/D040.html",89308],["assets/D040-DZsmkr97.js",483],["days/D041.html",89329],["assets/D041-DYMk8hJe.js",513],["days/D042.html",89312],["assets/D042-BQsBxnhp.js",489],["days/D043.html",89716],["assets/D043-CqP4n4f-.js",473],["days/D044.html",89724],["assets/D044-B9oR2Kyx.js",465],["days/D045.html",89296],["assets/D045-CtnFjEAe.js",477],["days/D046.html",89767],["assets/D046-CEPv4j7Z.js",513],["days/D047.html",89341],["assets/D047-DIRUXfZP.js",489],["days/D048.html",89747],["assets/D048-KZyiA6AV.js",453],["days/D049.html",89762],["assets/D049-CT24ar2a.js",489],["days/D050.html",89776],["assets/D050-CB13CAwk.js",483],["days/D051.html",89287],["assets/D051-B_yUogZo.js",477],["days/D052.html",89735],["assets/D052-Cvi_NBTE.js",477],["days/D053.html",89309],["assets/D053-B_lnFp4B.js",495],["days/D054.html",89768],["assets/D054-axo2HG-7.js",501],["days/D055.html",89761],["assets/D055-DgMTC_ZC.js",507],["days/D056.html",89296],["assets/D056-DAwDy3Nt.js",465],["days/D057.html",89737],["assets/D057-DxiMSU2o.js",495],["days/D058.html",89344],["assets/D058-Bx6c-z1S.js",477],["days/D059.html",89794],["assets/D059-BwmE5EZL.js",501],["days/D060.html",89779],["assets/D060-BfbF6-Kt.js",489],["days/D061.html",89750],["assets/D061-BnPdBLqq.js",459],["days/D062.html",89286],["assets/D062-DggCMFJC.js",483],["days/D063.html",89723],["assets/D063-Cccv-orn.js",487],["days/D064.html",89275],["assets/D064-D9DIqOa6.js",447],["days/D065.html",89303],["assets/D065-5D2HD3Lx.js",459],["days/D066.html",89375],["assets/D066-H4jPl8OG.js",513],["days/D067.html",89816],["assets/D067-DwF1zVq9.js",537],["days/D068.html",89306],["assets/D068-BWGTBYM2.js",435],["days/D069.html",89313],["assets/D069-DWEvTLsG.js",477],["days/D070.html",89354],["assets/D070-D6-UNJmz.js",497],["days/D071.html",89364],["assets/D071-BpH0Ixzy.js",497],["days/D072.html",89320],["assets/D072-CxHipHH-.js",497],["days/D073.html",89362],["assets/D073-DH0L5b8K.js",485],["days/D074.html",89378],["assets/D074-BVDg8u91.js",515],["days/D075.html",89323],["assets/D075-QPHmeuQY.js",489],["days/D076.html",89313],["assets/D076-CLvmydOP.js",491],["days/D077.html",89317],["assets/D077-Cv7Q6Kr9.js",491],["days/D078.html",89357],["assets/D078-tJjCLiJK.js",497],["days/D079.html",89332],["assets/D079-D09SxKjR.js",487],["days/D080.html",89342],["assets/D080-CHA81qUU.js",523],["days/D081.html",89358],["assets/D081-Crog6_lW.js",481],["days/D082.html",89339],["assets/D082-GEbz6mbu.js",487],["days/D083.html",89314],["assets/D083-B_mFCGki.js",467],["days/D084.html",89304],["assets/D084-CQMCN2WM.js",467],["days/D085.html",89314],["assets/D085-BqLV02HJ.js",467],["days/D086.html",89342],["assets/D086-DHTvM1vK.js",487],["days/D087.html",89369],["assets/D087-C3F4_CRf.js",495],["days/D088.html",89390],["assets/D088-CMTxkofY.js",519],["days/D089.html",89397],["assets/D089-Cwdwoc8b.js",505],["days/D090.html",89409],["assets/D090-qJPq7-u-.js",505],["days/D091.html",89450],["assets/D091-Bgd8plKa.js",543],["days/D092.html",89441],["assets/D092-CAmSOrNz.js",537],["days/D093.html",89382],["assets/D093-Cb-bpPJ6.js",493],["days/D094.html",89364],["assets/D094-BAJgOb9x.js",493],["days/D095.html",89375],["assets/D095-CyBuIGj0.js",501],["days/D096.html",89390],["assets/D096-4A0QfzyT.js",501],["days/D097.html",89418],["assets/D097-Da51Pu2p.js",523],["days/D098.html",89427],["assets/D098-ClYJXgnp.js",535],["days/D099.html",89408],["assets/D099-CIIf1smm.js",507],["days/D100.html",89436],["assets/D100-DTQBYrSa.js",511],["access/codes.json",642],["access/days/D006.json",42318],["access/days/D007.json",25190],["access/days/D008.json",31906],["access/days/D009.json",37038],["access/days/D010.json",39978],["access/days/D011.json",35162],["access/days/D012.json",29542],["access/days/D013.json",31642],["access/days/D014.json",30726],["access/days/D015.json",31794],["access/days/D016.json",29974],["access/days/D017.json",30602],["access/days/D018.json",38750],["access/days/D019.json",25062],["access/days/D020.json",41602],["access/days/D021.json",44986],["access/days/D022.json",29482],["access/days/D023.json",25766],["access/days/D024.json",23406],["access/days/D025.json",23694],["access/days/D026.json",23778],["access/days/D027.json",26474],["access/days/D028.json",24170],["access/days/D029.json",31322],["access/days/D030.json",26418],["access/days/D031.json",30926],["access/days/D032.json",30966],["access/days/D033.json",28550],["access/days/D034.json",36594],["access/days/D035.json",33222],["access/days/D036.json",33822],["access/days/D037.json",25022],["access/days/D038.json",36198],["access/days/D039.json",45610],["access/days/D040.json",28162],["access/days/D041.json",28726],["access/days/D042.json",26882],["access/days/D043.json",32462],["access/days/D044.json",31406],["access/days/D045.json",33230],["access/days/D046.json",35794],["access/days/D047.json",33350],["access/days/D048.json",33510],["access/days/D049.json",36786],["access/days/D050.json",33326],["access/days/D051.json",26314],["access/days/D052.json",27942],["access/days/D053.json",34150],["access/days/D054.json",37702],["access/days/D055.json",32630],["access/days/D056.json",25142],["access/days/D057.json",32206],["access/days/D058.json",24666],["access/days/D059.json",24650],["access/days/D060.json",26858],["access/days/D061.json",26290],["access/days/D062.json",28474],["access/days/D063.json",30354],["access/days/D064.json",27714],["access/days/D065.json",25818],["access/days/D066.json",38750],["access/days/D067.json",47826],["access/days/D068.json",27586],["access/days/D069.json",28034],["access/days/D070.json",32850],["access/days/D071.json",25750],["access/days/D072.json",24370],["access/days/D073.json",32350],["access/days/D074.json",31370],["access/days/D075.json",32174],["access/days/D076.json",45494],["access/days/D077.json",38414],["access/days/D078.json",34686],["access/days/D079.json",27678],["access/days/D080.json",32690],["access/days/D081.json",27394],["access/days/D082.json",26386],["access/days/D083.json",28586],["access/days/D084.json",27306],["access/days/D085.json",26058],["access/days/D086.json",29706],["access/days/D087.json",26898],["access/days/D088.json",27438],["access/days/D089.json",31910],["access/days/D090.json",30862],["access/days/D091.json",29398],["access/days/D092.json",28418],["access/days/D093.json",31946],["access/days/D094.json",31650],["access/days/D095.json",40474],["access/days/D096.json",30554],["access/days/D097.json",51830],["access/days/D098.json",52878],["access/days/D099.json",37854],["access/days/D100.json",28670],["access/search.json",147114],["assets/KaTeX_AMS-Regular-DMm9YOAa.woff",33516],["assets/KaTeX_AMS-Regular-DRggAlZN.ttf",63632],["assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf",12368],["assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff",7716],["assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff",7656],["assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf",12344],["assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf",19584],["assets/KaTeX_Fraktur-Bold-BsDP51OF.woff",13296],["assets/KaTeX_Fraktur-Regular-CB_wures.ttf",19572],["assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff",13208],["assets/KaTeX_Main-Bold-Jm3AIy58.woff",29912],["assets/KaTeX_Main-Bold-waoOVXN0.ttf",51336],["assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf",32968],["assets/KaTeX_Main-BoldItalic-SpSLRI95.woff",19412],["assets/KaTeX_Main-Italic-3WenGoN9.ttf",33580],["assets/KaTeX_Main-Italic-BMLOBm91.woff",19676],["assets/KaTeX_Main-Regular-Dr94JaBh.woff",30772],["assets/KaTeX_Main-Regular-ypZvNtVU.ttf",53580],["assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf",31196],["assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff",18668],["assets/KaTeX_Math-Italic-DA0__PXp.woff",18748],["assets/KaTeX_Math-Italic-flOr_0UB.ttf",31308],["assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf",24504],["assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff",14408],["assets/KaTeX_SansSerif-Italic-DN2j7dab.woff",14112],["assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf",22364],["assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf",19436],["assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff",12316],["assets/KaTeX_Script-Regular-C5JkGWo-.ttf",16648],["assets/KaTeX_Script-Regular-D5yQViql.woff",10588],["assets/KaTeX_Size1-Regular-C195tn64.woff",6496],["assets/KaTeX_Size1-Regular-Dbsnue_I.ttf",12228],["assets/KaTeX_Size2-Regular-B7gKUWhC.ttf",11508],["assets/KaTeX_Size2-Regular-oD1tc_U0.woff",6188],["assets/KaTeX_Size3-Regular-CTq5MqoE.woff",4420],["assets/KaTeX_Size3-Regular-DgpXs0kz.ttf",7588],["assets/KaTeX_Size4-Regular-BF-4gkZK.woff",5980],["assets/KaTeX_Size4-Regular-DWFBv043.ttf",10364],["assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff",16028],["assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf",27556],["assets/abnfDiagram-VCTEODGH-DkcGE4ow.js",1827],["assets/architecture-7GRP2DOG-DMitHei5.js",116],["assets/architectureDiagram-5GKGNRK7-BA5sb-lW.js",148660],["assets/blockDiagram-I7D4REHJ-DsT69_VR.js",40423],["assets/c4Diagram-7LVT6UL2-DM131gPK.js",64553],["assets/channel-UtqKH8HW.js",114],["assets/chunk-2Q5K7J3B-C1jixKkw.js",191],["assets/chunk-4HAMMTFA-Dof9RLxc.js",104841],["assets/chunk-5VM5RSS4-ZNzvKenW.js",362],["assets/chunk-75Z2AOVW-q0YBidK9.js",15370],["assets/chunk-DU6HZSFF-D0Sn6cOK.js",239150],["assets/chunk-F27PBJKO-BTY4j7nu.js",1981],["assets/chunk-FOHPRMQF-BugxhTSC.js",659841],["assets/chunk-GMAD6QVW-D-ze3E5R.js",51180],["assets/chunk-GVQU2GXP-BUDt30Gh.js",1418],["assets/chunk-IMKFNOWR-DbUyT-ed.js",37442],["assets/chunk-JWPE2WC7-DVXcaiue.js",223],["assets/chunk-L3NEJ4N5-BZgt1S_b.js",9680],["assets/chunk-OSK3NFVY-DsZ9EqzA.js",36450],["assets/chunk-P2QGCYS3-Db0z06S7.js",1947],["assets/chunk-POPQ4Y6H-LBy8d2Pf.js",578],["assets/chunk-PWAF6VOD-ByPN3y0J.js",5820],["assets/chunk-SHT3W25Y-C1EgvlTT.js",60720],["assets/chunk-SVP7TREG-B7r1r1gx.js",15647],["assets/chunk-TICWLB2K-DUtL-CRk.js",48641],["assets/chunk-XXDRQBXY-BMXy6rCH.js",266],["assets/chunk-Y2CYZVJY-DsF7k-Jl.js",155],["assets/classDiagram-ZZMXUADV-CgWm0FqA.js",760],["assets/classDiagram-v2-VYDZK3BY-CMEPV7wi.js",760],["assets/cose-bilkent-JH36ORCC-BhwPM_Lv.js",81169],["assets/cynefin-OW5HDTMX-lstsqKbR.js",111],["assets/cynefinDiagram-5FMLGOSQ-CA71_lF8.js",9952],["assets/cytoscape.esm-2aGSOiny.js",440913],["assets/d3-scale-Cx7OROvj.js",40320],["assets/d3-selection-CHKBxp-a.js",20680],["assets/dagre-C9wE1Guq.js",36404],["assets/dagre-GXQ25YYZ-uC8dADUF.js",11011],["assets/diagram-S7CK7UJ4-kRoTXUBO.js",8090],["assets/diagram-UQ7AKVKN-Dn41e8Qr.js",6083],["assets/diagram-VSXAHHWV-BbpGBOeA.js",10655],["assets/diagram-VX7I27RA-Ckq0LtUw.js",16067],["assets/diagram-Z3DM3KII-CzTmV2XF.js",4289],["assets/dist-D2jLtwDt.js",25571],["assets/ebnfDiagram-PWID7BFC-DjNnBPrL.js",2078],["assets/erDiagram-RLTQ6QDP-DS-QG0C_.js",30508],["assets/eventmodeling-NTZA5JFV-BxfJT8ci.js",117],["assets/flowDiagram-HODETNUW-kIETaDQn.js",532],["assets/ganttDiagram-EL5Y4UJY-8nzRuh6V.js",52211],["assets/gitGraph-4MIJSDKK-00GM4x20.js",112],["assets/gitGraphDiagram-WWUBYQGX--PJdYEz1.js",28973],["assets/graphlib-Coolbgrx.js",23431],["assets/info-A6RAGUB7-lfGfNJiF.js",108],["assets/infoDiagram-27XIBGKW-DYZvU8-j.js",660],["assets/ishikawaDiagram-5VMMS53U-DgjfJPar.js",17257],["assets/journeyDiagram-3NMN7TZE-JKVVwAk6.js",23112],["assets/kanban-definition-UXKFOSKX-C2kyyINA.js",19943],["assets/katex-DUVoET75.js",260381],["assets/mermaid-parser.core-CvqGCaUw.js",16554],["assets/mermaid.core-DgK2ua0J.js",94225],["assets/mindmap-definition-YA3MSWOX-DDrb1L_R.js",23092],["assets/packet-AYTQ26CC-Bi8Ia7ZI.js",110],["assets/pegDiagram-XKGWAZYB-By6o_oYO.js",2025],["assets/pie-WAS4IAKB-CWEFD-Ov.js",107],["assets/pieDiagram-E7YTZNPT-Dy7VUqvD.js",5004],["assets/quadrantDiagram-AXDQQJYC-DpRu-xwy.js",33473],["assets/radar-RG4KPBEZ-BfBKMxrG.js",109],["assets/railroad-74A4TZTK-CdyVz-1z.js",112],["assets/railroad-abnf-HS5TGJTU-CiS8k5ZW.js",116],["assets/railroad-ebnf-LZEXJU2U-bry2lJu2.js",116],["assets/railroad-peg-WCYAUIDC-BCk1Tmk5.js",115],["assets/railroadDiagram-O6MQD6OU-DAcBVpYm.js",1678],["assets/requirementDiagram-BXWQKSXE-DHVB9ZBa.js",30950],["assets/rough.esm-SEV3r55Z.js",27087],["assets/sankeyDiagram-P5KCCOFB-Dou33oXD.js",38714],["assets/sequenceDiagram-WJ2MYXX4-CoaupgQi.js",115321],["assets/sizeCapture-INFHLROL-ujIxvcD9.js",869],["assets/stateDiagram-D77RDMKH-txsKt_jY.js",10611],["assets/stateDiagram-v2-MP3YSRHH-DFXd4vCX.js",763],["assets/swimlanes-42K2YHIH-CoN0GlE7.js",110981],["assets/swimlanesDiagram-VR7AAH4N-DqUH1RaJ.js",796],["assets/timeline-definition-24CTP7MA-ZeuOiuZQ.js",30323],["assets/treeView-Q6P3EWNA-Db63BaK6.js",112],["assets/treemap-WGGIJYW6-BZmvD4cR.js",111],["assets/vennDiagram-4TSXK5OY-BnWA7zZD.js",41086],["assets/wardley-WFR3VGLG-x_E6J818.js",111],["assets/wardleyDiagram-VM6X3IG4-BrXjIrcO.js",25216],["assets/xychartDiagram-S5SC5T6Z-DjPz98pN.js",42721]]

const CACHE_NAME = `arch100-${VERSION}`
const DAY_RE = /^days\/D\d{3}\.html$/
const scopeUrl = self.registration.scope
const abs = (p) => new URL(p, scopeUrl).href
const scopePath = new URL(scopeUrl).pathname
const swPath = new URL('sw.js', scopeUrl).pathname
const OFFLINE_URL = abs('offline.html')
const ACCESS_MANIFEST_URL = abs('access/codes.json')
const PRECACHE_URLS = PRECACHE.map(abs)
const PRECACHE_SET = new Set(PRECACHE_URLS)
const TOTAL_BYTES = OFFLINE_PACK.reduce((sum, entry) => sum + entry[1], 0)
const TOTAL_FILES = OFFLINE_PACK.length
const DAYS_TOTAL = OFFLINE_PACK.filter((entry) => DAY_RE.test(entry[0])).length

let packRunning = false
let packCancelled = false

/* ── 生命周期 ─────────────────────────────────────────────── */

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      await cache.addAll(PRECACHE_URLS.map((url) => new Request(url, { cache: 'reload' })))
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys
          .filter((key) => key.startsWith('arch100-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
      await self.clients.claim()
    })()
  )
})

/* ── 请求拦截 ─────────────────────────────────────────────── */

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (!url.pathname.startsWith(scopePath)) return
  if (url.pathname === swPath) return

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigate(request))
    return
  }
  if (normalizeUrl(request.url) === ACCESS_MANIFEST_URL) {
    event.respondWith(handleAccessManifest(request))
    return
  }
  event.respondWith(handleAsset(request))
})

// 解锁清单始终网络优先：线上撤销某个解锁码后重新部署，已打开的设备也能立即感知。
async function handleAccessManifest(request) {
  const cache = await caches.open(CACHE_NAME)
  const key = normalizeUrl(request.url)
  try {
    const response = await fetch(
      new Request(key, { cache: 'no-store', credentials: 'same-origin' })
    )
    if (response && response.ok && response.status === 200 && response.type === 'basic') {
      cache.put(key, response.clone()).catch(() => {})
      return response
    }
    const cached = await cache.match(key)
    if (cached) return cached
    return response
  } catch (error) {
    const cached = await cache.match(key)
    if (cached) return cached
    return new Response('', { status: 504, statusText: 'Offline' })
  }
}

function normalizeUrl(href) {
  const url = new URL(href)
  url.hash = ''
  url.search = ''
  return url.href
}

async function handleNavigate(request) {
  const cache = await caches.open(CACHE_NAME)
  const key = normalizeUrl(request.url)
  const cached = await cache.match(key)
  if (cached) return cached

  try {
    const response = await fetch(request)
    if (response && response.ok && response.status === 200) {
      cache.put(key, response.clone()).catch(() => {})
    }
    return response
  } catch (error) {
    const fallback = await cache.match(OFFLINE_URL)
    if (fallback) return fallback
    return new Response(
      `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>离线中 · 架构 100</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#edf0f3;color:#142434;font-family:'PingFang SC','Microsoft YaHei',sans-serif"><main style="max-width:28rem;padding:2rem;background:#fcfdfe;border:1px solid #cbd4dd;border-top:3px solid #1d4f91"><h1 style="margin:0 0 .6rem;font-size:1.4rem">这一页还没有离线保存</h1><p style="margin:0 0 1.2rem;line-height:1.8;color:#3a4c5f">当前离线，请先回到学习台阅读已缓存的内容。</p><a href="${scopeUrl}" style="color:#1d4f91;font-weight:600">回到学习台</a></main></body></html>`,
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    )
  }
}

async function handleAsset(request) {
  const cache = await caches.open(CACHE_NAME)
  const cached = await cache.match(request)
  const wantsFresh = request.cache === 'no-cache' || request.cache === 'reload'
  if (cached && !wantsFresh) return cached

  try {
    const response = await fetch(request)
    if (response && response.ok && response.status === 200 && response.type === 'basic') {
      cache.put(request, response.clone()).catch(() => {})
    }
    return response
  } catch (error) {
    if (cached) return cached
    return new Response('', { status: 504, statusText: 'Offline' })
  }
}

/* ── 状态 ─────────────────────────────────────────────────── */

async function getStatus() {
  const cache = await caches.open(CACHE_NAME)
  const keys = await cache.keys()
  const have = new Set(keys.map((request) => request.url))

  let coreReady = true
  for (const url of PRECACHE_URLS) {
    if (!have.has(url)) {
      coreReady = false
      break
    }
  }

  let filesCached = 0
  let cachedBytes = 0
  let daysCached = 0
  let coreCachedFiles = 0
  for (const entry of OFFLINE_PACK) {
    const [path, size] = entry
    if (have.has(abs(path))) {
      filesCached++
      cachedBytes += size
      if (DAY_RE.test(path)) daysCached++
      if (PRECACHE_SET.has(abs(path))) coreCachedFiles++
    }
  }

  return {
    type: 'PWA_STATUS',
    version: VERSION,
    coreReady,
    coreCount: PRECACHE.length,
    coreCachedFiles,
    totalBytes: TOTAL_BYTES,
    cachedBytes,
    filesTotal: TOTAL_FILES,
    filesCached,
    daysTotal: DAYS_TOTAL,
    daysCached,
    complete: filesCached >= TOTAL_FILES,
    packing: packRunning,
  }
}

async function broadcast(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' })
  for (const client of clients) {
    try {
      client.postMessage(message)
    } catch (error) {
      /* client may have gone away */
    }
  }
}

/* ── 全站离线包 ───────────────────────────────────────────── */

async function runOfflinePack() {
  if (packRunning) return
  packRunning = true
  packCancelled = false

  let failed = 0
  let filesCached = 0
  let cachedBytes = 0
  let daysCached = 0

  try {
    const cache = await caches.open(CACHE_NAME)
    const existing = new Set((await cache.keys()).map((request) => request.url))

    for (const entry of OFFLINE_PACK) {
      const [path, size] = entry
      if (existing.has(abs(path))) {
        filesCached++
        cachedBytes += size
        if (DAY_RE.test(path)) daysCached++
      }
    }

    let lastEmit = 0
    let emitChain = Promise.resolve()
    const emitProgress = (force = false) => {
      const now = Date.now()
      if (!force && now - lastEmit < 180) return emitChain
      lastEmit = now
      const snapshot = {
        type: 'OFFLINE_PROGRESS',
        cachedBytes,
        totalBytes: TOTAL_BYTES,
        filesCached,
        filesTotal: TOTAL_FILES,
        daysCached,
        daysTotal: DAYS_TOTAL,
        packing: true,
      }
      emitChain = emitChain.then(() => broadcast(snapshot)).catch(() => {})
      return emitChain
    }

    await emitProgress(true)

    let cursor = 0
    const worker = async () => {
      while (!packCancelled) {
        const index = cursor++
        if (index >= OFFLINE_PACK.length) return
        const [path, size] = OFFLINE_PACK[index]
        const url = abs(path)
        if (existing.has(url)) continue

        try {
          const response = await fetch(new Request(url, { cache: 'no-cache' }))
          if (response && response.ok && response.status === 200) {
            await cache.put(url, response)
            existing.add(url)
            filesCached++
            cachedBytes += size
            if (DAY_RE.test(path)) daysCached++
          } else {
            failed++
          }
        } catch (error) {
          failed++
        }
        emitProgress(false)
      }
    }

    const workerCount = Math.min(4, Math.max(1, OFFLINE_PACK.length))
    await Promise.all(Array.from({ length: workerCount }, () => worker()))
    await emitChain

    packRunning = false
    const status = await getStatus()
    await broadcast({
      type: 'OFFLINE_DONE',
      aborted: packCancelled && !status.complete,
      failed,
      status,
    })
  } catch (error) {
    packRunning = false
    failed = Math.max(1, failed)
    let status = null
    try {
      status = await getStatus()
    } catch (statusError) {
      /* ignore */
    }
    await broadcast({
      type: 'OFFLINE_DONE',
      aborted: false,
      failed,
      status,
      error: String(error),
    })
  } finally {
    packRunning = false
  }
}

async function clearOffline() {
  if (packRunning) {
    packCancelled = true
    const start = Date.now()
    while (packRunning && Date.now() - start < 15000) {
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
  }

  const cache = await caches.open(CACHE_NAME)
  const keys = await cache.keys()
  let removed = 0
  for (const request of keys) {
    if (!PRECACHE_SET.has(request.url)) {
      try {
        if (await cache.delete(request)) removed++
      } catch (error) {
        /* ignore */
      }
    }
  }

  const status = await getStatus()
  await broadcast({ type: 'OFFLINE_CLEARED', removed, status })
}

/* ── 消息通道 ─────────────────────────────────────────────── */

self.addEventListener('message', (event) => {
  const data = event.data
  if (!data || typeof data !== 'object') return

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting()
    return
  }

  if (data.type === 'GET_STATUS') {
    const port = event.ports && event.ports[0]
    event.waitUntil(
      getStatus()
        .then((status) => {
          if (port) port.postMessage(status)
          else if (event.source) event.source.postMessage(status)
        })
        .catch(() => {
          if (port) {
            try {
              port.postMessage({ type: 'PWA_STATUS', error: true })
            } catch (error) {
              /* ignore */
            }
          }
        })
    )
    return
  }

  if (data.type === 'CACHE_OFFLINE_PACK') {
    event.waitUntil(runOfflinePack())
    return
  }

  if (data.type === 'CANCEL_OFFLINE_PACK') {
    if (packRunning) packCancelled = true
    return
  }

  if (data.type === 'CLEAR_OFFLINE') {
    event.waitUntil(clearOffline())
  }
})
