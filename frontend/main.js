document.getElementById('todoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const itemName = document.getElementById('itemName').value;
  const itemDescription = document.getElementById('itemDescription').value;

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemName, itemDescription })
    });
    const data = await res.json();
    alert('Server response: ' + JSON.stringify(data));
  } catch (err) {
    alert('Failed: ' + err);
  }
});
