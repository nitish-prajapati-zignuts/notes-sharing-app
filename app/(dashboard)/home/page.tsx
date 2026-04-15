"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  CheckSquare, 
  Image as ImageIcon, 
  Archive, 
  MoreVertical,
  Plus,
  X,
  Palette,
  UserPlus,
  BellPlus,
  Pin
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";

type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

type Note = {
  id: string;
  title: string;
  content: string | TodoItem[];
  image?: string; // Field for the data URL
  mode: "text" | "todo";
  isPinned?: boolean;
};

export default function HomePage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mode, setMode] = useState<"text" | "todo">("text");
  
  // Create Note States
  const [title, setTitle] = useState("");
  const [noteText, setNoteText] = useState("");
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Saved Notes Gallery State
  const [notes, setNotes] = useState<Note[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    const hasContent = mode === "text" ? noteText.trim() : todos.some(t => t.text.trim());
    
    // Save if there is a title, text, todos, or an image
    if (title.trim() || hasContent || selectedImage) {
      const newNote: Note = {
        id: Date.now().toString(),
        title: title,
        mode: mode,
        content: mode === "text" ? noteText : [...todos],
        image: selectedImage || undefined,
      };
      setNotes([newNote, ...notes]);
    }

    // Reset fields
    setTitle("");
    setNoteText("");
    setTodos([]);
    setSelectedImage(null);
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
  }, [title, noteText, todos, mode, selectedImage]);

  const addTodoRow = () => {
    setTodos([...todos, { id: Date.now().toString(), text: "", completed: false }]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setIsExpanded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.div className="w-full min-h-screen p-8 bg-slate-50/50">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        accept="image/*" 
        className="hidden" 
      />

      {/* 1. CREATOR SECTION */}
      <div className="flex justify-center w-full mb-12">
        <div 
          ref={containerRef}
          className={cn(
            "w-full max-w-[600px] bg-white rounded-xl transition-all duration-200 shadow-md border border-slate-200 relative overflow-hidden",
            isExpanded ? "shadow-xl border-slate-300" : "hover:shadow-lg"
          )}
        >
          <div className="flex flex-col w-full">
            {/* Image Preview in Creator */}
            {selectedImage && (
              <div className="relative w-full group">
                <img 
                  src={selectedImage} 
                  alt="Preview" 
                  className="w-full h-auto max-h-[450px] object-cover" 
                />
                <Button 
                  variant="destructive" 
                  size="icon" 
                  className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}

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
                        <Checkbox 
                          checked={todo.completed} 
                          onCheckedChange={() => {
                            setTodos(todos.map(t => t.id === todo.id ? {...t, completed: !t.completed} : t))
                          }} 
                        />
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
                  <Button variant="ghost" size="icon" onClick={() => { setIsExpanded(true); setMode("todo"); if(todos.length === 0) addTodoRow(); }}>
                    <CheckSquare className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={triggerFileInput}>
                    <ImageIcon className="h-5 w-5" />
                  </Button>
                </div>
              )}
            </div>

            {isExpanded && (
              <div className="flex items-center justify-between px-3 pb-2">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon"><Palette className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={triggerFileInput}><ImageIcon className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><BellPlus className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><UserPlus className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Archive className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                </div>
                <Button variant="ghost" onClick={handleClose} className="font-semibold text-sm">Close</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. GALLERY SECTION */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
        <AnimatePresence>
          {notes.map((note) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={note.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group h-fit overflow-hidden"
            >
              {note.image && (
                <img 
                  src={note.image} 
                  alt="Note attachment" 
                  className="w-full h-auto border-b border-slate-100" 
                />
              )}
              
              <div className="p-4">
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
                   <Button variant="ghost" size="icon" className="h-7 w-7"><Pin className="h-3.5 w-3.5" /></Button>
                   <Button variant="ghost" size="icon" className="h-7 w-7"><MoreVertical className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}