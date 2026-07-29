document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('dropzone');
    const fileUpload = document.getElementById('file-upload');
    const previewImage = document.getElementById('preview-image');
    const dropzoneContent = dropzone.querySelector('.space-y-1');
    const promptInput = document.getElementById('prompt-input');
    const autoGenerateBtn = document.getElementById('auto-generate-btn');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');
    const generateBtn = document.getElementById('generate-btn');

    // Handle Drag and Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropzone.classList.add('drag-active');
    }

    function unhighlight(e) {
        dropzone.classList.remove('drag-active');
    }

    dropzone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    fileUpload.addEventListener('change', function() {
        handleFiles(this.files);
    });

    // Make dropzone click trigger file input if not clicking the actual input
    dropzone.addEventListener('click', (e) => {
        if(e.target !== fileUpload && !previewImage.classList.contains('hidden')) {
             // allow re-upload
             fileUpload.click();
        }
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewImage.src = e.target.result;
                    previewImage.classList.remove('hidden');
                    dropzoneContent.classList.add('hidden');

                    // Simulate auto-generating prompt on upload
                    simulateAutoGenerate();
                };
                reader.readAsDataURL(file);
            }
        }
    }

    // Auto-generate prompt simulation
    autoGenerateBtn.addEventListener('click', simulateAutoGenerate);

    function simulateAutoGenerate() {
        const prompts = [
            "A user holding the product, pointing at it excitedly, bright natural lighting, TikTok style.",
            "Product sitting on a marble countertop, soft studio lighting, minimalist aesthetic.",
            "A fast-paced montage of someone unboxing the product, upbeat vibe, high contrast."
        ];

        promptInput.classList.add('opacity-50');
        setTimeout(() => {
            promptInput.value = prompts[Math.floor(Math.random() * prompts.length)];
            promptInput.classList.remove('opacity-50');
        }, 500);
    }

    // Suggestion chips
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const currentVal = promptInput.value;
            const appendText = chip.innerText;
            if (currentVal) {
                promptInput.value = currentVal + ", " + appendText;
            } else {
                promptInput.value = appendText;
            }
        });
    });

    // Generate button simulation
    generateBtn.addEventListener('click', () => {
        const originalText = generateBtn.innerText;
        generateBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-2"></i> Generating...';
        generateBtn.classList.add('opacity-75', 'cursor-not-allowed');

        setTimeout(() => {
            generateBtn.innerHTML = originalText;
            generateBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            alert('Simulation Complete: Ad Generated! (This is a mock UI)');
        }, 2000);
    });
});