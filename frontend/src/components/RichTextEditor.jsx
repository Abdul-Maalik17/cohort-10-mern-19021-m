import { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

function RichTextEditor({ initialContent = '', onChange, disabled = false }) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: initialContent,
        editable: !disabled,
        onUpdate: ({ editor }) => {
            onChange?.(editor.getHTML());
        },
    });

    useEffect(() => {
        if (editor) {
            editor.setEditable(!disabled, false);
        }
    }, [editor, disabled]);

    if (!editor) {
        return null;
    }

    return (
        <div className="rich-text-editor">
            <div className="editor-toolbar">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={disabled}
                    aria-label="Bold"
                >
                    Bold
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={disabled}
                    aria-label="Italic"
                >
                    Italic
                </button>

                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                    }
                    disabled={disabled}
                    aria-label="Heading"
                >
                    Heading
                </button>

                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                    disabled={disabled}
                    aria-label="Bullet List"
                >
                    Bullet List
                </button>
            </div>

            <EditorContent editor={editor} />
        </div>
    );
}

export default RichTextEditor;