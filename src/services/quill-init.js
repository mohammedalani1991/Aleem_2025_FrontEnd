import Quill from 'quill'; // Ensure Quill is imported

export const initializeQuill = (selector, onChangeCallback) => {
  if (typeof Quill !== 'undefined') {
    const elements = document.querySelectorAll(selector);

    if (elements.length > 0) {
      return Array.from(elements).map(element => {
        const quill = new Quill(element, {
          modules: {
            toolbar: [
              ['bold', 'italic'],
              ['link', 'blockquote', 'code-block'],
              [{ list: 'ordered' }, { list: 'bullet' }],
            ],
          },
          theme: 'snow',
          placeholder: 'Start typing here...',
        });

        // Listen for changes and call the onChangeCallback
        quill.on('text-change', () => {
          if (onChangeCallback) {
            onChangeCallback(quill.root.innerHTML);
          }
        });

        return quill;
      });
    } else {
      console.error('No elements found for the specified selector');
    }
  } else {
    console.error('Quill is not defined');
  }
};
