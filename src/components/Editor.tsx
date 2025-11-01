import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { VoiceInconsistencyMark } from '../extensions/VoiceInconsistencyMark';
import '../styles/editor.css';
import '../styles/underlines.css';

interface EditorProps {
  content: string;
  onChange: (content: string) => void;
  editable?: boolean;
}

export function Editor({ content, onChange, editable = true }: EditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      VoiceInconsistencyMark,
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none dialogue-editor',
        'data-placeholder': 'Start writing your dialogue here...',
      },
    },
  });

  // Expose editor instance for external use (applying marks)
  (window as any).__editor = editor;

  return (
    <div className="editor-wrapper">
      <EditorContent editor={editor} />
    </div>
  );
}
