"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const wondersGrid = document.getElementById("wonders-grid");

    /**
     * Structured dataset for Vietnam's 6 natural wonders.
     * @type {Array<{id: number, name: string, description: string, image: string, alt: string, width: number, height: number}>}
     */
    const WONDERS = [
        {
            id: 1,
            name: "Vịnh Hạ Long",
            description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
            image: "images/1-vinh-ha-long.jpg",
            alt: "Cảnh biển Vịnh Hạ Long với hàng dừa và bãi cát trắng",
            width: 1024,
            height: 684
        },
        {
            id: 2,
            name: "Hang Sơn Đoòng",
            description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
            image: "images/2-son-doong.jpg",
            alt: "Hố sụt tràn ánh sáng và rừng cây nguyên sinh trong Hang Sơn Đoòng",
            width: 768,
            height: 1024
        },
        {
            id: 3,
            name: "Thác Bản Giốc",
            description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
            image: "images/3-thac-ban-gioc.jpg",
            alt: "Thác Bản Giốc nhiều tầng nước trắng xóa giữa núi non Cao Bằng",
            width: 1024,
            height: 768
        },
        {
            id: 4,
            name: "Fansipan",
            description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
            image: "images/4-fansipan.jpg",
            alt: "Biển mây trắng bồng bềnh nhìn từ đỉnh núi Fansipan",
            width: 1024,
            height: 683
        },
        {
            id: 5,
            name: "Đồng bằng sông Cửu Long",
            description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
            image: "images/5-mekong.jpg",
            alt: "Ghe thuyền buôn bán nông sản trên chợ nổi Đồng bằng sông Cửu Long",
            width: 1024,
            height: 682
        },
        {
            id: 6,
            name: "Động Phong Nha",
            description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
            image: "images/6-phong-nha.jpg",
            alt: "Nhũ đá kỳ ảo và lối đi bên trong Động Phong Nha",
            width: 1024,
            height: 610
        }
    ];

    /**
     * Creates a semantic <article> card element for a natural wonder item.
     * @param {{id: number, name: string, description: string, image: string, alt: string, width: number, height: number}} wonder
     * @returns {HTMLElement}
     */
    function createWonderCard(wonder) {
        const card = document.createElement("article");
        card.className = "wonder-card";

        const mediaWrapper = document.createElement("div");
        mediaWrapper.className = "wonder-media";

        const img = document.createElement("img");
        img.src = wonder.image;
        img.alt = wonder.alt;
        img.width = wonder.width;
        img.height = wonder.height;
        img.loading = "lazy";
        img.decoding = "async";

        mediaWrapper.appendChild(img);

        const content = document.createElement("div");
        content.className = "wonder-content";

        const title = document.createElement("h2");
        title.className = "wonder-title";
        title.textContent = `${wonder.id}. ${wonder.name}`;

        const description = document.createElement("p");
        description.className = "wonder-description";
        description.textContent = wonder.description;

        content.appendChild(title);
        content.appendChild(description);

        card.appendChild(mediaWrapper);
        card.appendChild(content);

        return card;
    }

    /**
     * Renders all wonder cards into the target grid container using a DocumentFragment.
     * @param {HTMLElement} container
     * @param {Array} items
     */
    function renderWonders(container, items) {
        const fragment = document.createDocumentFragment();
        items.forEach((wonder) => {
            fragment.appendChild(createWonderCard(wonder));
        });
        container.replaceChildren(fragment);
    }

    if (wondersGrid) {
        renderWonders(wondersGrid, WONDERS);
    }
});
