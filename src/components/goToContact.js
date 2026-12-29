export const goToContact = (interest) => {
  const select = document.getElementById('interest');
  if (interest && select) {
    select.value = interest;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};
