// Retro UI Tab Functionality
document.addEventListener('DOMContentLoaded', function() {
  const tabButtons = document.querySelectorAll('.tabs button');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      // Add theme functionality based on button text
      const buttonText = this.textContent;
      
      switch(buttonText) {
        case 'WEB-DES':
          document.body.style.backgroundColor = '#aeb197';
          console.log('Web Design mode activated!');
          break;
        case 'PALADIN':
          document.body.style.backgroundColor = '#b19eb1';
          console.log('Paladin mode activated!');
          break;
        case 'WARMACHINE':
          document.body.style.backgroundColor = '#b1a49e';
          console.log('Warmachine mode activated!');
          break;
        default:
          console.log('Unknown mode selected');
      }
    });
  });
  
  // Set default active button
  if (tabButtons.length > 0) {
    tabButtons[0].classList.add('active');
  }
});
