function expandImage(src) {
    var modal = document.getElementById("imageModal");
    var modalImg = document.getElementById("expandedImg");
    modal.style.display = "block";
    modalImg.src = src;
}

function closeModal() {
    var modal = document.getElementById("imageModal");
    modal.style.display = "none";
}

function copyCode() {
    navigator.clipboard.writeText('yoaushq').then(function() {
        var btn = document.getElementById('copyBtn');
        btn.textContent = 'Code Copied!';
        setTimeout(function() {
            btn.textContent = 'Copy Code';
        }, 2000);
    });
}