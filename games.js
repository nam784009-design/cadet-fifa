// 홈에 보이는 게임 목록. 새 게임은 폴더를 하나 만들고 여기에 한 칸을 더하면 된다.
window.GAMES = [
  {
    id: "soccer",
    name: "풀타임 11",
    path: "soccer/",
    color: "#0c5a34",
    icon: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15894d"/><path d="M0 0h24v120H0zM48 0h24v120H48zM96 0h24v120H96z" fill="#1a9b58"/><circle cx="60" cy="120" r="46" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.5"/><ellipse cx="62" cy="95" rx="28" ry="5" fill="#0a4427" opacity=".5"/><circle cx="60" cy="56" r="34" fill="#fff"/><clipPath id="b"><circle cx="60" cy="56" r="34"/></clipPath><g clip-path="url(#b)"><path d="M60 43l12.4 9-4.7 14.6H52.3L47.6 52z" fill="#16203a"/><path d="M60 43V27M72.4 52l15-5M67.700 66.600l9.500 13M52.300 66.600l-9.500 13M47.600 52l-15-5" stroke="#16203a" stroke-width="3" fill="none"/><path d="M48 18h24l-3 10-9 5-9-5zM95 38l-8 9 2 11 10 4zM84 92l-7-13-11 1-5 12zM36 92l7-13 11 1 5 12zM25 38l8 9-2 11-10 4z" fill="#16203a"/></g></svg>`,
  },
  {
    id: "splash",
    name: "첨벙 대작전",
    path: "splash/",
    color: "#0f3550",
    icon: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#ffd45e"/><path d="M0 84q15-12 30 0t30 0 30 0 30 0v36H0z" fill="#2aa9e0"/><path d="M0 100q15-10 30 0t30 0 30 0 30 0v20H0z" fill="#1583bd"/><path d="M46 14h28L65 30H55z" fill="#ff6b4a"/><ellipse cx="60" cy="61" rx="34" ry="35" fill="#1583bd"/><ellipse cx="58" cy="58" rx="30" ry="31" fill="#3cbcf0"/><ellipse cx="46" cy="46" rx="7" ry="11" transform="rotate(28 46 46)" fill="#fff"/><circle cx="50" cy="64" r="4.500" fill="#0f3550"/><circle cx="74" cy="64" r="4.500" fill="#0f3550"/><path d="M55 72q7 8 14 0" fill="none" stroke="#0f3550" stroke-width="4" stroke-linecap="round"/><path d="M14 50q-6 10 0 14 7-4 0-14zM104 34q-6 10 0 14 7-4 0-14z" fill="#2aa9e0"/></svg>`,
  },
];
