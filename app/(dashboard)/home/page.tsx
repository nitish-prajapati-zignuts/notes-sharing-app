"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  CheckSquare, 
  Image as ImageIcon, 
  Paintbrush, 
  Archive, 
  MoreVertical,
  Undo,
  Redo,
  Plus,
  X,
  LucideRemoveFormatting,
  Palette,
  UserPlus,
  BellPlus,
  Image
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

type Note = {
  id: string;
  title: string;
  content: string | TodoItem[];
  mode: "text" | "todo";
};

export default function HomePage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mode, setMode] = useState<"text" | "todo">("text");
  
  // Create Note States
  const [title, setTitle] = useState("");
  const [noteText, setNoteText] = useState("");
  const [todos, setTodos] = useState<TodoItem[]>([]);

  // Saved Notes Gallery State
  const [notes, setNotes] = useState<Note[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    // Only save if there's actual content
    const hasContent = mode === "text" ? noteText.trim() : todos.some(t => t.text.trim());
    
    if (title.trim() || hasContent) {
      const newNote: Note = {
        id: Date.now().toString(),
        title: title,
        mode: mode,
        content: mode === "text" ? noteText : [...todos],
      };
      setNotes([newNote, ...notes]); // Add to the top of the list
    }

    // Reset fields
    setTitle("");
    setNoteText("");
    setTodos([]);
    setIsExpanded(false);
    setMode("text");
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        handleClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [title, noteText, todos, mode]);

  const addTodoRow = () => {
    setTodos([...todos, { id: Date.now().toString(), text: "", completed: false }]);
  };

  return (
    <div className="w-full min-h-screen p-8">
      {/* 1. CREATOR SECTION */}
      <div className="flex justify-center w-full mb-12">
        <div 
          ref={containerRef}
          className={cn(
            "w-full max-w-[600px] bg-white rounded-xl transition-all duration-200 shadow-md border border-slate-200 relative",
            isExpanded ? "shadow-xl border-slate-300" : "hover:shadow-lg"
          )}
        >
          <div className="flex flex-col w-full">
            {isExpanded && (
              <div className="px-4 pt-4">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full text-lg font-medium bg-transparent outline-none placeholder:text-slate-500 text-slate-900"
                />
              </div>
            )}

            <div className="px-4 py-3 flex items-center">
              <div className="flex-1">
                {mode === "text" ? (
                  <textarea
                    onClick={() => setIsExpanded(true)}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Take a note..."
                    className={cn(
                      "w-full bg-transparent outline-none resize-none placeholder:text-slate-600 placeholder:font-medium text-slate-800 block transition-all",
                      isExpanded ? "min-h-[120px] mt-2 text-base" : "h-7 text-sm pt-1"
                    )}
                  />
                ) : (
                  <div className="flex flex-col gap-2 py-2">
                    {todos.map((todo) => (
                      <div key={todo.id} className="flex items-center gap-3">
                        <Checkbox checked={todo.completed} onCheckedChange={() => {
                           setTodos(todos.map(t => t.id === todo.id ? {...t, completed: !t.completed} : t))
                        }} />
                        <input 
                          className="flex-1 bg-transparent border-none outline-none text-sm"
                          value={todo.text}
                          onChange={(e) => setTodos(todos.map(t => t.id === todo.id ? {...t, text: e.target.value} : t))}
                          placeholder="List item"
                        />
                      </div>
                    ))}
                    <div className="flex items-center gap-3 text-slate-500 cursor-pointer" onClick={addTodoRow}>
                      <Plus className="h-4 w-4" />
                      <span className="text-sm">List item</span>
                    </div>
                  </div>
                )}
              </div>
              
              {!isExpanded && (
                <div className="flex items-center gap-0.5 text-slate-500 shrink-0">
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setIsExpanded(true); setMode("todo"); addTodoRow(); }}>
                    <CheckSquare className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon"><Paintbrush className="h-5 w-5" /></Button>
                  <Button variant="ghost" size="icon"><ImageIcon className="h-5 w-5" /></Button>
                </div>
              )}
            </div>

            {isExpanded && (
              <div className="flex items-center justify-between px-3 pb-2">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon"><Palette className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><UserPlus className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><BellPlus className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Archive className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Image className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                </div>
                <Button variant="ghost" onClick={handleClose} className="font-semibold text-sm">Close</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. GALLERY SECTION (The Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
        {notes.map((note) => (
          <div 
            key={note.id}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group h-fit break-inside-avoid"
          >
            {note.title && <h3 className="font-bold text-slate-900 mb-2">{note.title}</h3>}
            
            {note.mode === "text" ? (
              <p className="text-sm text-slate-700 whitespace-pre-wrap">{note.content as string}</p>
            ) : (
              <ul className="space-y-1">
                {(note.content as TodoItem[]).map((todo) => (
                  <li key={todo.id} className="flex items-center gap-2 text-sm">
                    <Checkbox checked={todo.completed} disabled className="h-3 w-3" />
                    <span className={cn(todo.completed && "line-through text-slate-400")}>
                      {todo.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            
            <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
               <Button variant="ghost" size="icon" className="h-7 w-7"><Archive className="h-3.5 w-3.5" /></Button>
               <Button variant="ghost" size="icon" className="h-7 w-7"><MoreVertical className="h-3.5 w-3.5" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}