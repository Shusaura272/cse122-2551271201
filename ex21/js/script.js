'use strict';

// Chapter dataset for interactive portal navigation
const chapters = {
  html: {
    heading: 'Bài tập HTML cơ bản',
    topics: ['Đảo chuỗi', 'Phân tích chuỗi', 'Tìm và thay thế'],
    lines: ['Trung Tâm Tin học – ĐH KHTN', 'Chào mừng các bạn đến với ngôn ngữ HTML']
  },
  js: {
    heading: 'Bài tập JavaScript cơ bản',
    topics: ['In lịch tờ', 'Đồng hồ LED', 'Máy tính bỏ túi'],
    lines: ['Thực hành biến, hàm và sự kiện DOM', 'Xử lý tương tác mượt mà với ES6+']
  },
  objects: {
    heading: 'Các đối tượng trong JavaScript',
    topics: ['Date & Intl', 'Array & Map', 'LocalStorage'],
    lines: ['Quản lý dữ liệu bằng mảng đối tượng', 'Lưu trữ trạng thái bền vững trên trình duyệt']
  },
  css: {
    heading: 'CSS3 và bố cục hiện đại',
    topics: ['CSS Grid Areas', 'Flexbox & Variables', 'Responsive & Dark Mode'],
    lines: ['Thay thế frameset bằng CSS Grid Areas', 'Tự động gộp 1 cột trên thiết bị di động']
  }
};

const menuLinks = Array.from(document.querySelectorAll('.menu-link'));
const headingEl = document.getElementById('section-heading');
const topicBarEl = document.getElementById('topic-bar');
const sampleEl = document.getElementById('preview-sample');

const renderChapter = (topicKey) => {
  const data = chapters[topicKey];
  if (!data || !headingEl || !topicBarEl || !sampleEl) return;

  headingEl.textContent = data.heading;
  topicBarEl.replaceChildren(
    ...data.topics.map((label) => {
      const li = document.createElement('li');
      li.textContent = label;
      return li;
    })
  );
  sampleEl.replaceChildren(
    ...data.lines.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    })
  );
};

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuLinks.forEach((item) => {
      const isActive = item === link;
      item.classList.toggle('is-active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'location');
      } else {
        item.removeAttribute('aria-current');
      }
    });
    renderChapter(link.dataset.topic);
  });
});
