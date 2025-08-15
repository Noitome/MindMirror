import tkinter as tk
from tkinter import ttk

class TimerFrame(ttk.Frame):
    def __init__(self, parent, timer_manager, data_manager):
        super().__init__(parent)
        self.timer_manager = timer_manager
        self.data_manager = data_manager
        self.timer = timer_manager.create_timer()
        self.setup_ui()
        
    def setup_ui(self):
        # Task name
        self.name_var = tk.StringVar()
        name_entry = ttk.Entry(
            self,
            textvariable=self.name_var,
            width=30
        )
        name_entry.pack(side=tk.LEFT, padx=5)
        
        # Time display
        self.time_label = ttk.Label(
            self,
            text="00:00:00",
            width=10
        )
        self.time_label.pack(side=tk.LEFT, padx=5)
        
        # Controls
        self.start_button = ttk.Button(
            self,
            text="Start",
            command=self.toggle_timer,
            width=8
        )
        self.start_button.pack(side=tk.LEFT, padx=2)
        
        ttk.Button(
            self,
            text="Reset",
            command=self.reset_timer,
            width=8
        ).pack(side=tk.LEFT, padx=2)
        
        self.timer.set_update_callback(self.update_display)
        
    def toggle_timer(self):
        if self.timer.is_running:
            self.timer.stop()
            self.start_button.configure(text="Start")
        else:
            self.timer.name = self.name_var.get() or "Untitled"
            self.timer.start()
            self.start_button.configure(text="Stop")
            
    def reset_timer(self):
        self.timer.reset()
        
    def update_display(self):
        current_time = self.timer.get_current_time()
        hours = int(current_time.total_seconds() // 3600)
        minutes = int((current_time.total_seconds() % 3600) // 60)
        seconds = int(current_time.total_seconds() % 60)
        self.time_label.configure(
            text=f"{hours:02d}:{minutes:02d}:{seconds:02d}"
        )
