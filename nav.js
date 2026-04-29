const currentPage = location.pathname.split('/').pop() || 'index.html';

const navHTML = `
  <nav style="
    width: 56px;
    border-right: 1px solid #e0e0e0;
    background: white;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px 6px;
    flex-shrink: 0;
  ">
    <a href="index.html" title="Home" style="
      width: 44px;
      height: 44px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      color: ${currentPage === 'index.html' ? '#111' : '#888'};
      background: ${currentPage === 'index.html' ? '#f0f0f0' : 'transparent'};
      position: relative;
    ">
      ${currentPage === 'index.html' ? `
        <span style="
          position: absolute;
          left: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 20px;
          background: #111;
          border-radius: 0 3px 3px 0;
        "></span>
      ` : ''}
      <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M2 7.5L9 2l7 5.5V16H12v-4H6v4H2V7.5z" stroke-linejoin="round"/>
      </svg>
    </a>
    <a href="form.html" title="Form" style="
      width: 44px;
      height: 44px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      color: ${currentPage === 'form.html' ? '#111' : '#888'};
      background: ${currentPage === 'form.html' ? '#f0f0f0' : 'transparent'};
      position: relative;
    ">
      ${currentPage === 'form.html' ? `
        <span style="
          position: absolute;
          left: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 20px;
          background: #111;
          border-radius: 0 3px 3px 0;
        "></span>
      ` : ''}
      <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="2" y="2" width="14" height="14" rx="2"/>
        <line x1="5" y1="6" x2="13" y2="6"/>
        <line x1="5" y1="9" x2="13" y2="9"/>
        <line x1="5" y1="12" x2="9"  y2="12"/>
      </svg>
    </a>
  </nav>
`;

document.body.insertAdjacentHTML('afterbegin', navHTML);