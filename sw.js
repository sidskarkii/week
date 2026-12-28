/* The whole site without a signal. build.mjs fills in the lists.
   - One cache per version, filled completely and checked against the fingerprint of every file before it counts. A page is always one version.
   - A new version waits until the page asks for it (offline.js), so nothing changes under somebody's hands.
   - Of the looks only the one of this week is brought by itself; the page says which ones stay (look.js, kept).
   - The shopping list and the wishlist are never answered from here. The pages keep their own last good copy and say so. */
const BUILD = "142a74000ff3", SHELL = {"app.css":"097d1f3dd0ca","app.js":"7ed3870688ec","art/icon-180.png":"951f32da20d1","art/icon-512.png":"f46a579ef6b1","./":"a21c341583b8","late.js":"238e960c7c57","manifest.webmanifest":"6344c38811d3"}, LATER = {"demo/pic-abs-advanced-0.webp":"e474803a9547","demo/pic-abs-advanced-1.webp":"1e08c9946ab4","demo/pic-abs-ankles-0.webp":"14f7fb4d894d","demo/pic-abs-ankles-1.webp":"523b6876afd8","demo/pic-abs-bar-0.webp":"f021444ec802","demo/pic-abs-bar-1.webp":"f1b65f23b217","demo/pic-abs-behind-0.webp":"9705b78c9b12","demo/pic-abs-behind-1.webp":"4c98ddfa9c96","demo/pic-abs-bend-0.webp":"51689c74dac1","demo/pic-abs-bend-1.webp":"490809d498d6","demo/pic-abs-bent-0.webp":"5edf4a3ccf46","demo/pic-abs-bent-1.webp":"e7ba90dca034","demo/pic-abs-chest-0.webp":"a23c2e8cc1fe","demo/pic-abs-chest-1.webp":"2de489212657","demo/pic-abs-cross-high-0.webp":"69b02f3b61fb","demo/pic-abs-cross-high-1.webp":"bd13ab9a5ca8","demo/pic-abs-cross-low-0.webp":"eb5b4e6794a2","demo/pic-abs-cross-low-1.webp":"c01bb17b41f8","demo/pic-abs-cross-mid-0.webp":"9a789bf3dfc8","demo/pic-abs-cross-mid-1.webp":"906ed4b1b53f","demo/pic-abs-diagonal-0.webp":"0ff0258a9c25","demo/pic-abs-diagonal-1.webp":"2a83212483d5","demo/pic-abs-feet-0.webp":"b780b781803a","demo/pic-abs-feet-1.webp":"5663d074f240","demo/pic-abs-full-0.webp":"4e7faf264eca","demo/pic-abs-full-1.webp":"27d0cf124bd2","demo/pic-abs-gar-bent-0.webp":"b2a33edc4542","demo/pic-abs-gar-bent-1.webp":"fb6866e66cb6","demo/pic-abs-gar-long-0.webp":"49a37ad9453c","demo/pic-abs-gar-long-1.webp":"92111b3b2fd0","demo/pic-abs-gar-mid-0.webp":"57ddbd546b5e","demo/pic-abs-gar-mid-1.webp":"1a3d958bb286","demo/pic-abs-hang-0.webp":"a355ac4c737c","demo/pic-abs-hang-1.webp":"c2d76b01d79c","demo/pic-abs-incline-0.webp":"0aef165a0785","demo/pic-abs-incline-1.webp":"e678e36931df","demo/pic-abs-knees-0.webp":"aea41e845dcc","demo/pic-abs-knees-1.webp":"01bede06ac47","demo/pic-abs-long-0.webp":"e474803a9547","demo/pic-abs-long-1.webp":"057052560fc2","demo/pic-abs-partial-0.webp":"4e7faf264eca","demo/pic-abs-partial-1.webp":"0a276af760cc","demo/pic-abs-short-0.webp":"02ede33f7107","demo/pic-abs-short-1.webp":"15140a49c0a8","demo/pic-abs-single-0.webp":"c4d63693d3d2","demo/pic-abs-single-1.webp":"9bb75ad5224b","demo/pic-abs-stretch-high-0.webp":"caf45c871ed8","demo/pic-abs-stretch-high-1.webp":"c278addf0f53","demo/pic-abs-stretch-low-0.webp":"16d72af26592","demo/pic-abs-stretch-low-1.webp":"8ca0adeee69c","demo/pic-abs-stretch-mid-0.webp":"3d5a474e8b78","demo/pic-abs-stretch-mid-1.webp":"c937d2ed6303","demo/pic-abs-superman-0.webp":"3f3df8e1cfbc","demo/pic-abs-superman-1.webp":"dba363ff44f1","demo/pic-abs-teaser-0.webp":"06e300bb1c75","demo/pic-abs-teaser-1.webp":"e5a79c8bacef","demo/pic-abs-toes-0.webp":"04ba398611ee","demo/pic-abs-toes-1.webp":"72058ee7175d","demo/pic-abs-tuck-0.webp":"f080df63fcca","demo/pic-abs-tuck-1.webp":"3442cf1ae50e","demo/pic-abs-up-0.webp":"9a0c6ed64903","demo/pic-abs-up-1.webp":"4f3e939a0794","demo/pic-abs-vertical-0.webp":"bab33d142821","demo/pic-abs-vertical-1.webp":"2a83212483d5","demo/pic-abs-weighted-0.webp":"54df44aad79e","demo/pic-abs-weighted-1.webp":"e1b243f513a9","demo/pic-abs-wide-0.webp":"e128899c688c","demo/pic-abs-wide-1.webp":"c49e7650f607","demo/pic-alternating-bent-knee-heel-touch-0.webp":"b85b6fae44b8","demo/pic-alternating-bent-knee-heel-touch-1.webp":"a9e9c103bef5","demo/pic-alternating-heel-slide-0.webp":"65ffaa5cb998","demo/pic-alternating-heel-slide-1.webp":"cde94aca478d","demo/pic-assisted-pistol-0.webp":"38f4467cf7ff","demo/pic-assisted-pistol-1.webp":"ca94ae11f062","demo/pic-back-extension-0.webp":"7b556507d214","demo/pic-back-extension-1.webp":"3f8b5c67fd0c","demo/pic-bar-hang-0.webp":"b727fc33f031","demo/pic-bar-hang-1.webp":"bc0378dc2120","demo/pic-brace-easy-breathing-0.webp":"215a6acb24cf","demo/pic-brace-easy-breathing-1.webp":"215a6acb24cf","demo/pic-brisk-walk-0.webp":"3affb4f5e652","demo/pic-brisk-walk-1.webp":"9115e8d2e00c","demo/pic-chair-supported-one-arm-row-0.webp":"65b3769dba41","demo/pic-chair-supported-one-arm-row-1.webp":"3728da602410","demo/pic-chest-supported-db-row-0.webp":"25f4abd74dc5","demo/pic-chest-supported-db-row-1.webp":"5f601b3c6c45","demo/pic-chest-supported-elbows-out-row-0.webp":"f5edb0931eda","demo/pic-chest-supported-elbows-out-row-1.webp":"523be1358305","demo/pic-concentration-curl-0.webp":"68ca9e38d8fc","demo/pic-concentration-curl-1.webp":"cc5140ceb828","demo/pic-cross-body-crunch-0.webp":"2759be678266","demo/pic-cross-body-crunch-1.webp":"484b771a9d79","demo/pic-db-crunch-0.webp":"f520ab8a21b4","demo/pic-db-crunch-1.webp":"c57ed46010c9","demo/pic-db-floor-press-0.webp":"55fda7656842","demo/pic-db-floor-press-1.webp":"75eed17a3783","demo/pic-db-romanian-deadlift-0.webp":"afd464335569","demo/pic-db-romanian-deadlift-1.webp":"6e4569753365","demo/pic-dead-bug-toe-tap-0.webp":"08498fea6872","demo/pic-dead-bug-toe-tap-1.webp":"6bb0ccc8ef2b","demo/pic-easy-deep-squat-0.webp":"45380c2ab8a1","demo/pic-easy-deep-squat-1.webp":"65736c7c3867","demo/pic-elbows-out-bent-over-row-0.webp":"7d62b7b03094","demo/pic-elbows-out-bent-over-row-1.webp":"9af7a73d8cad","demo/pic-feet-elevated-push-up-0.webp":"aff02ffc48e4","demo/pic-feet-elevated-push-up-1.webp":"612168c33e71","demo/pic-flat-db-press-0.webp":"c2ca7e74109d","demo/pic-flat-db-press-1.webp":"b75028cb0500","demo/pic-front-splits-practice-0.webp":"ac2c5ad62920","demo/pic-front-splits-practice-1.webp":"7cdcd0f6a600","demo/pic-goblet-squat-0.webp":"79a8feee083f","demo/pic-goblet-squat-1.webp":"b4fa00fd1c6b","demo/pic-hammer-curl-0.webp":"cfa7ba1bc911","demo/pic-hammer-curl-1.webp":"37f93719fd0f","demo/pic-hamstring-walkout-0.webp":"8ed4da1d4da5","demo/pic-hamstring-walkout-1.webp":"400d72e0376d","demo/pic-incline-curl-0.webp":"4aeab283b041","demo/pic-incline-curl-1.webp":"d4cad1c5b45a","demo/pic-incline-db-press-0.webp":"a708760a610c","demo/pic-incline-db-press-1.webp":"8f13fb910666","demo/pic-left-side-lying-rib-curl-0.webp":"c10baa3a6269","demo/pic-left-side-lying-rib-curl-1.webp":"4e9e2db2769a","demo/pic-left-side-plank-knees-down-0.webp":"6af67d4feb15","demo/pic-left-side-plank-knees-down-1.webp":"cbc2cd508ed7","demo/pic-lying-triceps-extension-0.webp":"7c633801a37e","demo/pic-lying-triceps-extension-1.webp":"dd8d34012d9f","demo/pic-one-arm-db-row-0.webp":"de63ec92f7d8","demo/pic-one-arm-db-row-1.webp":"b480ed4a60b9","demo/pic-one-arm-kickback-0.webp":"051de5d2ac74","demo/pic-one-arm-kickback-1.webp":"65dbf156086c","demo/pic-one-arm-preacher-curl-0.webp":"fe02431db2c7","demo/pic-one-arm-preacher-curl-1.webp":"ad2b03da2a6f","demo/pic-one-arm-wrist-curl-0.webp":"52651b8b4233","demo/pic-one-arm-wrist-curl-1.webp":"5603e8d47bfa","demo/pic-one-arm-wrist-curl-chair-0.webp":"5efa92bac6fb","demo/pic-one-arm-wrist-curl-chair-1.webp":"e9398428f982","demo/pic-one-arm-wrist-raise-0.webp":"bdb2ce325e62","demo/pic-one-arm-wrist-raise-1.webp":"80bebbb07ad9","demo/pic-one-arm-wrist-raise-chair-0.webp":"b7c0f2b6f1d7","demo/pic-one-arm-wrist-raise-chair-1.webp":"e1eee39c63d2","demo/pic-one-leg-balance-by-a-wall-0.webp":"ae27cf0de64a","demo/pic-one-leg-balance-by-a-wall-1.webp":"8c5c860460b9","demo/pic-overhead-triceps-extension-0.webp":"62e1b6cb1448","demo/pic-overhead-triceps-extension-1.webp":"508c373a2126","demo/pic-palms-up-curl-0.webp":"35dda0825a3c","demo/pic-palms-up-curl-1.webp":"35af558b5bba","demo/pic-prone-y-raise-0.webp":"1b6f417df71d","demo/pic-prone-y-raise-1.webp":"16813a281d47","demo/pic-pull-up-0.webp":"01e2a9ca55ae","demo/pic-pull-up-1.webp":"31a583c0b2e6","demo/pic-push-up-0.webp":"2e9c5b141696","demo/pic-push-up-1.webp":"f01a536d5d4b","demo/pic-rear-fly-0.webp":"de737e8ba914","demo/pic-rear-fly-1.webp":"33ebab89232a","demo/pic-reverse-crunch-0.webp":"46b7875adfb1","demo/pic-reverse-crunch-1.webp":"fbaf9a69ace5","demo/pic-reverse-nordic-0.webp":"476b9702c1d8","demo/pic-reverse-nordic-1.webp":"755a6216600e","demo/pic-right-side-lying-rib-curl-0.webp":"9effed2a81ee","demo/pic-right-side-lying-rib-curl-1.webp":"843fa302b42d","demo/pic-right-side-plank-knees-down-0.webp":"ec04c130c7ad","demo/pic-right-side-plank-knees-down-1.webp":"64f54520457a","demo/pic-seated-calf-raise-0.webp":"6c847479c8fb","demo/pic-seated-calf-raise-1.webp":"c97d64e58151","demo/pic-seated-calf-raise-chair-0.webp":"f6ad5746dd62","demo/pic-seated-calf-raise-chair-1.webp":"de085737ba4c","demo/pic-seated-db-shoulder-press-0.webp":"9b5cf867d191","demo/pic-seated-db-shoulder-press-1.webp":"18ab797057c3","demo/pic-short-dead-bug-tap-arms-resting-0.webp":"58868bb9620b","demo/pic-short-dead-bug-tap-arms-resting-1.webp":"b541f1c3703b","demo/pic-short-reach-dead-bug-0.webp":"1f43c4770df6","demo/pic-short-reach-dead-bug-1.webp":"9bc69042cae1","demo/pic-shoulder-blade-push-up-0.webp":"2d3520b4b863","demo/pic-shoulder-blade-push-up-1.webp":"5e78d846bd55","demo/pic-shrug-0.webp":"f4c2c5a0d124","demo/pic-shrug-1.webp":"681e30998f9f","demo/pic-side-lying-hip-raise-0.webp":"2f6f0714389b","demo/pic-side-lying-hip-raise-1.webp":"4531d89e9b77","demo/pic-side-lying-side-raise-0.webp":"b4bfa9a4b92b","demo/pic-side-lying-side-raise-1.webp":"d2b94af7a056","demo/pic-side-plank-0.webp":"e89468a22a58","demo/pic-side-plank-1.webp":"5901ab8ebba1","demo/pic-side-raise-0.webp":"2925cb8c82ab","demo/pic-side-raise-1.webp":"656f6ec51a43","demo/pic-side-squat-0.webp":"76f3aa59869f","demo/pic-side-squat-1.webp":"514dec046cfe","demo/pic-slow-curl-feet-down-0.webp":"dd59774ea6f1","demo/pic-slow-curl-feet-down-1.webp":"6a64d0ebf17d","demo/pic-slow-heel-taps-3-s-down-light-touch-0.webp":"8771104ddbce","demo/pic-slow-heel-taps-3-s-down-light-touch-1.webp":"5bb64a60f5de","demo/pic-small-bent-knee-reverse-curl-0.webp":"f359a4af26ce","demo/pic-small-bent-knee-reverse-curl-1.webp":"de4945b4fc9e","demo/pic-small-curl-feet-down-0.webp":"dd59774ea6f1","demo/pic-small-curl-feet-down-1.webp":"6a64d0ebf17d","demo/pic-split-squat-0.webp":"98a533191df0","demo/pic-split-squat-1.webp":"1125cced3e00","demo/pic-standing-bent-over-rear-fly-0.webp":"e1715bbbca58","demo/pic-standing-bent-over-rear-fly-1.webp":"995801b81540","demo/pic-standing-calf-raise-0.webp":"f4ecfa1c94f4","demo/pic-standing-calf-raise-1.webp":"01c0b1f50107","demo/pic-standing-db-overhead-press-0.webp":"2bc5eaf38d7f","demo/pic-standing-db-overhead-press-1.webp":"f905f0723c85","demo/pic-triceps-kickback-0.webp":"10355a120444","demo/pic-triceps-kickback-1.webp":"bd48f72c8722","demo/pic-tuck-l-sit-0.webp":"78934b581407","demo/pic-tuck-l-sit-1.webp":"f50723c76cfb","demo/pic-two-dumbbell-bent-over-row-0.webp":"fa2b1bc71354","demo/pic-two-dumbbell-bent-over-row-1.webp":"769fbb61de78","demo/pic-walk-jog-0.webp":"d6a93ef22e4b","demo/pic-walk-jog-1.webp":"1531cbd7e142","demo/pic-wall-handstand-0.webp":"0fdeea33ffa5","demo/pic-wall-handstand-1.webp":"78b38293f342","demo/pic-wall-slide-0.webp":"1a9f1bc6e1c8","demo/pic-wall-slide-1.webp":"a60d24bfe155","demo/pic-wrist-curl-0.webp":"e49b51e10329","demo/pic-wrist-curl-1.webp":"56cae664872d","demo/pic-wrist-curl-chair-0.webp":"e7aa1c89e718","demo/pic-wrist-curl-chair-1.webp":"fc3406c09413","demo/pic-wrist-raise-0.webp":"0169b0ee209d","demo/pic-wrist-raise-1.webp":"27a784378af4","demo/pic-wrist-raise-chair-0.webp":"baa77e9903f1","demo/pic-wrist-raise-chair-1.webp":"9994ec3205ee"}, LOOKS = {"2026-12-14":{"from":"2026-12-14","approved":true,"files":{"looks/2026-12-14/bowl.webp":"91dc2cadc7c3","looks/2026-12-14/breakfast-burrito.webp":"d3bceb83e36a","looks/2026-12-14/chicken-rendang.webp":"eb37953329dd","looks/2026-12-14/fri-dark.webp":"64b0e81840a8","looks/2026-12-14/fri-light.webp":"2210e57db2e2","looks/2026-12-14/gear.webp":"86882db62428","looks/2026-12-14/goat-curry.webp":"36d9e8898109","looks/2026-12-14/kitchen-detail.webp":"1805a6bb4eb1","looks/2026-12-14/look.js":"b8f716438a86","looks/2026-12-14/mango-lassi.webp":"ba8d4eecc29a","looks/2026-12-14/mon-dark.webp":"608e014c94b3","looks/2026-12-14/mon-light.webp":"a2dd1766cb5c","looks/2026-12-14/sat-dark.webp":"f5ea802d2d4f","looks/2026-12-14/sat-light.webp":"2983a7baa0a4","looks/2026-12-14/shop-bread-rice.webp":"25612cde00dd","looks/2026-12-14/shop-dark.webp":"0f75f2df3611","looks/2026-12-14/shop-freezer.webp":"2de26230cfbb","looks/2026-12-14/shop-fridge.webp":"aac558991777","looks/2026-12-14/shop-light.webp":"b93f1a26faa1","looks/2026-12-14/shop-meat.webp":"aadefde504ab","looks/2026-12-14/shop-produce.webp":"c524fcc90f99","looks/2026-12-14/shop-sauces.webp":"603b4facab5b","looks/2026-12-14/shop-spices.webp":"002e0eef9b13","looks/2026-12-14/shop-storing.webp":"7371305b622a","looks/2026-12-14/sun-dark.webp":"5ffe0889183e","looks/2026-12-14/sun-light.webp":"5d740a141fc6","looks/2026-12-14/thu-dark.webp":"be76c055078a","looks/2026-12-14/thu-light.webp":"934aaf19e4aa","looks/2026-12-14/tue-dark.webp":"98c0e99bea56","looks/2026-12-14/tue-light.webp":"15b95092ab80","looks/2026-12-14/wed-dark.webp":"66e367b894ac","looks/2026-12-14/wed-detail.webp":"ef2300fc982d","looks/2026-12-14/wed-light.webp":"f048c78937a0","looks/2026-12-14/wish-dark.webp":"fbe28524cf98","looks/2026-12-14/wish-light.webp":"23de4bc8ad34","looks/2026-12-14/yaki-udon.webp":"7078f9ea27f4"}},"2026-12-21":{"from":"2026-12-21","approved":false,"files":{"looks/2026-12-21/bowl.webp":"0ff9c04f91bf","looks/2026-12-21/breakfast-burrito.webp":"61a256c30223","looks/2026-12-21/chicken-rendang.webp":"3cdd768b45a6","looks/2026-12-21/coiny.otf":"4a5fbd9fb4d9","looks/2026-12-21/dish-dark.webp":"dec5f1fcb02d","looks/2026-12-21/dish-light.webp":"62faf2facd16","looks/2026-12-21/extra-dark-piece.webp":"b262349c297e","looks/2026-12-21/extra-dark.webp":"1b309c127c2e","looks/2026-12-21/extra-light-piece.webp":"b262349c297e","looks/2026-12-21/extra-light.webp":"c4f8fe2564b0","looks/2026-12-21/fri-dark-piece.webp":"5bd97dc0afcb","looks/2026-12-21/fri-dark.webp":"f278511187ff","looks/2026-12-21/fri-light-piece.webp":"5bd97dc0afcb","looks/2026-12-21/fri-light.webp":"3b89fe16084a","looks/2026-12-21/goat-curry.webp":"02d2385a9973","looks/2026-12-21/kavoon.otf":"63c458fa77b4","looks/2026-12-21/lilitaone.otf":"385603876861","looks/2026-12-21/look.js":"676b6b77f97c","looks/2026-12-21/mango-lassi.webp":"6094e25a4572","looks/2026-12-21/mon-dark-piece.webp":"52ab4f363bb2","looks/2026-12-21/mon-dark.webp":"f40805b6fe02","looks/2026-12-21/mon-light-piece.webp":"52ab4f363bb2","looks/2026-12-21/mon-light.webp":"a07b6e7abb11","looks/2026-12-21/rancheros.webp":"32e42ff6eb7b","looks/2026-12-21/sat-dark-piece.webp":"e823f21be3f1","looks/2026-12-21/sat-dark.webp":"fc33230bf665","looks/2026-12-21/sat-light-piece.webp":"e823f21be3f1","looks/2026-12-21/sat-light.webp":"b609cd42bf1c","looks/2026-12-21/shake.webp":"96449d14d4e2","looks/2026-12-21/shop-bread-rice.webp":"2ce248f98dbe","looks/2026-12-21/shop-dark-piece.webp":"517bf9fd0a8c","looks/2026-12-21/shop-dark.webp":"24f2e40c3ff3","looks/2026-12-21/shop-freezer.webp":"bf1cafccddf5","looks/2026-12-21/shop-fridge.webp":"fac187c200f1","looks/2026-12-21/shop-light-piece.webp":"517bf9fd0a8c","looks/2026-12-21/shop-light.webp":"3289d5e37cd6","looks/2026-12-21/shop-meat.webp":"2b41ac81c5ba","looks/2026-12-21/shop-produce.webp":"82b1e1d07a15","looks/2026-12-21/shop-sauces.webp":"77a629ecdc27","looks/2026-12-21/shop-spices.webp":"e1443077bde8","looks/2026-12-21/shop-storing.webp":"c262a70754bb","looks/2026-12-21/sun-dark-piece.webp":"3bf9f391a86e","looks/2026-12-21/sun-dark.webp":"4b412d845fad","looks/2026-12-21/sun-light-piece.webp":"3bf9f391a86e","looks/2026-12-21/sun-light.webp":"cb318a0ab2c3","looks/2026-12-21/thu-dark-piece.webp":"564688f96bd4","looks/2026-12-21/thu-dark.webp":"0a19f0aa0407","looks/2026-12-21/thu-light-piece.webp":"564688f96bd4","looks/2026-12-21/thu-light.webp":"88017343ea7a","looks/2026-12-21/titanone.otf":"a409ac8ae17b","looks/2026-12-21/tue-dark-piece.webp":"3d41f8e79945","looks/2026-12-21/tue-dark.webp":"e4ce23e48c37","looks/2026-12-21/tue-light-piece.webp":"3d41f8e79945","looks/2026-12-21/tue-light.webp":"8659bc9ef223","looks/2026-12-21/wed-dark-piece.webp":"bf194a18363e","looks/2026-12-21/wed-dark.webp":"fa94b6c2a8c8","looks/2026-12-21/wed-light-piece.webp":"bf194a18363e","looks/2026-12-21/wed-light.webp":"46c68d4c3854","looks/2026-12-21/wish-dark.webp":"3dd862690af6","looks/2026-12-21/wish-detail.webp":"a3aa300792e6","looks/2026-12-21/wish-light.webp":"d880742902d5","looks/2026-12-21/yaki-udon.webp":"0c0610a82582"}}}
const scope = self.registration.scope, NAME = `week:${scope}:`
const shell = `${NAME}shell:${BUILD}`, pictures = `${NAME}pictures`, visited = `${NAME}visited`, wardrobe = `${NAME}looks`
const at = path => new URL(path, scope).href
const LIVE = new Set(['food/data/shop.json', 'wishlist.json'].map(at))
const known = new Map(Object.keys(SHELL).map(path => [at(path), path])), later = new Map(Object.keys(LATER).map(path => [at(path), path]))
known.set(at('index.html'), './')
const ofLook = new Map(Object.values(LOOKS).flatMap(({ files }) => Object.entries(files).map(([path, hash]) => [at(path), [path, hash]])))
const hook = ([path, hash]) => at(path) + '?' + hash, hooksOf = id => Object.entries(LOOKS[id].files).map(hook)

const print = async response => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await response.arrayBuffer()))].map(byte => byte.toString(16).padStart(2, '0')).join('').slice(0, 12)
// The right file or an error: a server that is half way through an update gives the old one for a while.
async function bring(path, hash) {
  const response = await fetch(new Request(at(path), { cache: 'reload', credentials: 'same-origin' }))
  if (!response.ok || await print(response.clone()) !== hash) throw new Error('not the file of this version: ' + path)
  return response
}
async function some(list, run, width = 6) {
  const waiting = [...list]
  await Promise.all(Array.from({ length: width }, async () => { while (waiting.length) await run(waiting.shift()) }))
}

// A whole look, checked file by file like everything else. What is there stays.
async function bringLook(id) {
  const cache = await caches.open(wardrobe)
  await some(Object.entries(LOOKS[id].files), async file => { if (!await cache.match(hook(file))) await cache.put(hook(file), await bring(...file)) })
}
// The look of today, and one that is on the phone already because he tries it on.
async function looksAtStart() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Sydney' }), ids = Object.keys(LOOKS), due = ids.filter(id => LOOKS[id].approved && LOOKS[id].from <= today).at(-1) ?? ids[0]
  const here = (await (await caches.open(wardrobe)).keys()).map(({ url }) => url)
  return ids.filter(id => id === due || here.some(url => url.startsWith(at(`looks/${id}/look.js`))))
}
async function keepLooks(ids) {
  ids = ids.filter(id => LOOKS[id])
  for (const id of ids) await bringLook(id) // Without a signal it ends here, and nothing is thrown away.
  const cache = await caches.open(wardrobe), keep = new Set(ids.flatMap(hooksOf))
  if (keep.size) for (const request of await cache.keys()) if (!keep.has(request.url)) await cache.delete(request)
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(shell), old = (await caches.keys()).filter(name => name.startsWith(NAME + 'shell:') && name !== shell)
  try {
    await some(Object.entries(SHELL), async ([path, hash]) => {
      // What did not change is taken over from the version before.
      for (const name of old) { const had = await (await caches.open(name)).match(at(path)); if (had && await print(had.clone()) === hash) return cache.put(at(path), had) }
      await cache.put(at(path), await bring(path, hash))
    })
    for (const id of await looksAtStart()) await bringLook(id)
  } catch (error) { await caches.delete(shell); throw error }
  // The very first one starts at once: there is no version before it to mix with.
  if (!self.registration.active) await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith(NAME + 'shell:') && name !== shell) await caches.delete(name)
  const cache = await caches.open(pictures), wanted = new Set(Object.entries(LATER).map(([path, hash]) => at(path) + '?' + hash))
  for (const request of await cache.keys()) if (!wanted.has(request.url)) await cache.delete(request)
  const closet = await caches.open(wardrobe), hooks = new Set(Object.keys(LOOKS).flatMap(hooksOf))
  for (const request of await closet.keys()) if (!hooks.has(request.url)) await closet.delete(request)
  await self.clients.claim()
})()))

// The exercise pictures come after everything else, and go on where they stopped.
let loading = null
const loadPictures = async () => {
  const cache = await caches.open(pictures)
  await some(Object.entries(LATER), async ([path, hash]) => {
    const key = at(path) + '?' + hash
    if (await cache.match(key)) return
    try { await cache.put(key, await bring(path, hash)) } catch { /* Next time. */ }
  }, 3)
}
self.addEventListener('message', event => {
  if (event.data === 'use this version') event.waitUntil(self.skipWaiting())
  if (event.data === 'pictures') event.waitUntil(loading ??= loadPictures().finally(() => { loading = null }))
  if (event.data?.looks) event.waitUntil(keepLooks(event.data.looks).catch(() => { /* Next time. */ }))
  if (event.data === 'which version') event.source?.postMessage({ version: BUILD })
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url), bare = url.origin + url.pathname
  if (!bare.startsWith(scope) || LIVE.has(bare)) return
  if (known.has(bare)) event.respondWith((async () => {
    const had = await (await caches.open(shell)).match(at(known.get(bare)))
    return had ?? fetch(request)
  })())
  else if (later.has(bare)) event.respondWith((async () => {
    const path = later.get(bare), had = await (await caches.open(pictures)).match(at(path) + '?' + LATER[path])
    return had ?? fetch(request)
  })())
  else if (ofLook.has(bare)) event.respondWith((async () => {
    const cache = await caches.open(wardrobe), file = ofLook.get(bare), had = await cache.match(hook(file))
    if (had) return had
    try { const response = await bring(...file); await cache.put(hook(file), response.clone()); return response } catch {
      // The first day of a look and no signal: the page then wears one that is on the phone.
      if (bare.endsWith('/look.js')) for (const id of Object.keys(LOOKS).reverse()) { const other = await cache.match(hook(ofLook.get(at(`looks/${id}/look.js`)))); if (other) return other }
      return fetch(request)
    }
  })())
  // The older pages beside this one: fresh with a signal, the last visit without.
  else if (bare.startsWith(at('monday/')) || bare.startsWith(at('food/'))) event.respondWith((async () => {
    const cache = await caches.open(visited)
    try {
      const response = await fetch(request)
      if (response.ok && response.type === 'basic') await cache.put(bare, response.clone())
      return response
    } catch (error) {
      const had = await cache.match(bare)
      if (had) return had
      throw error
    }
  })())
})
