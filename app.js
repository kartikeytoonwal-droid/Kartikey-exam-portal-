
document.getElementById('startBtn').addEventListener('click', () => {
  const name = document.getElementById('studentName').value.trim();
  const mobile = document.getElementById('mobile').value.trim();

  if (name.length < 2) {
    alert('कृपया अपना पूरा नाम लिखें।');
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    alert('कृपया 10 अंकों का मोबाइल नंबर लिखें।');
    return;
  }

  alert('अभी कोई प्रकाशित परीक्षा उपलब्ध नहीं है।');
});
