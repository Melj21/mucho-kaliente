function showTab(tabId, event) {
  const tabs = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-btn');

  // Hide all tabs
  tabs.forEach(tab => tab.style.display = 'none');

  // Remove active class from all buttons
  buttons.forEach(btn => btn.classList.remove('active'));

  // Show the selected tab
  document.getElementById(tabId).style.display = 'block';

  // Mark the clicked button as active
  event.target.classList.add('active');
}
