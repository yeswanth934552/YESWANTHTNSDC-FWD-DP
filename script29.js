function downloadResume() {
    // Create a simple printable version of the resume
    const printableContent = document.querySelector('.container').innerHTML;
    const win = window.open('', '', 'height=800,width=600');
    win.document.write('<html><head><title>Resume</title>');
    win.document.write('<link rel="stylesheet" href="style.css">');
    win.document.write('</head><body >');
    win.document.write(printableContent);
    win.document.write('</body></html>');
    win.document.close();
    win.print();
  }
  