const shapes = [
{ id:1, name:"Shape-1", img:"https://iheartcraftythings.com/wp-content/uploads/2021/04/Car-DRAWING-%E2%80%93-STEP-6.jpg"},
{ id:2, name:"Shape-2", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_IK_PuNmmtbWMb95s8JAdm_JNpGFAPEKp8A&s"},
{ id:3, name:"Shape-3", img:"https://png.pngtree.com/png-vector/20230531/ourmid/pngtree-cute-rabbit-drawing-coloring-pages-vector-png-image_6786262.png"},
{ id:4, name:"Shape-4", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV04mCvtWlDehJTT7R0gg6o2BhiHtzVmRV6A&s"},
{ id:5, name:"Shape-5", img:"https://www.thermopedia.com/content/5479/PreVF1.gif"},
{ id:6, name:"Shape-6", img:"https://instrumentationtools.com/wp-content/uploads/2016/11/instrumentationtools.com_loop-diagram-example.png"},
{ id:7, name:"Shape-7", img:"https://cdn11.bigcommerce.com/s-gnnlm86bn5/images/stencil/1280x1280/products/41651/120743/LineArt_WD_FP9X168__04346.1628213690__06080.1628213858.jpg?c=1"},
{ id:8, name:"Shape-8", img:"https://5.imimg.com/data5/SELLER/Default/2024/11/464459950/FO/PE/XE/28510594/bb1027-u8.jpg"},
{ id:9, name:"Shape-9", img:"https://www.shutterstock.com/image-vector/compressor-icon-isolated-on-white-600w-2344594863.jpg"},
{ id:10, name:"Shape-10", img:"https://gallery.proficad.com/Preview/2026.s.png"},
{ id:11, name:"Shape-11", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR__1r_ftQlTwR1OknAl0irZ9C3BtP8HOxL1g&s"},
{ id:12, name:"Shape-12", img:"https://thumbs.dreamstime.com/b/halved-round-badge-half-circle-icon-stock-vector-illustration-halved-round-badge-linear-half-circle-icon-stock-vector-168790396.jpg"},
{ id:13, name:"Shape-13", img:"https://png.pngtree.com/png-vector/20220719/ourlarge/pngtree-horizontal-cylinder-icon-shape-symbol-vector-box-math-barrel-vector-png-image_47656554.jpg"},
{ id:14, name:"Shape-14", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNhZ7fJsjzW7tI_Mr45ARBgckPTxD5Y7nv3w&s"},
{ id:15, name:"Shape-15", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAS0otiJ7Ejnax-hVZMUJ_FTKkyfD-0vUX-g&s"},
{ id:16, name:"Shape-16", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk0_AYguIyZ9-nd_YG6xkYBFqjN8hGSzh_Mw&s"}
];

const container = document.getElementById("shapeContainer");

shapes.forEach(shape => {

const card = document.createElement("div");
card.classList.add("shape-card");

card.innerHTML = `
<img src="${shape.img}" alt="${shape.name}">
<div class="shape-label">${shape.name}</div>
`;

container.appendChild(card);

});
