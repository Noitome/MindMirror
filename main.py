import tkinter as tk
from tkinter import ttk
from timer_manager import TimerManager
from ui_components import TimerFrame
from data_manager import DataManager

class TimeTrackerApp:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("Time Tracker")
        self.root.geometry("800x600")
        
        self.timer_manager = TimerManager()
        self.data_manager = DataManager()
        
        self.setup_ui()
        
    def setup_ui(self):
        # Top controls
        controls_frame = ttk.Frame(self.root)
        controls_frame.pack(fill=tk.X, padx=5, pady=5)
        
        ttk.Button(
            controls_frame, 
            text="Add Timer", 
            command=self.add_timer
        ).pack(side=tk.LEFT, padx=5)
        
        # Timers container
        self.timers_frame = ttk.Frame(self.root)
        self.timers_frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Add initial timer
        self.add_timer()
        
    def add_timer(self):
        timer_frame = TimerFrame(
            self.timers_frame,
            self.timer_manager,
            self.data_manager
        )
        timer_frame.pack(fill=tk.X, padx=5, pady=2)
        
    def run(self):
        self.root.protocol("WM_DELETE_WINDOW", self.on_closing)
        self.root.mainloop()
        
    def on_closing(self):
        self.data_manager.save_all_timers(self.timer_manager.get_all_timers())
        self.root.destroy()

if __name__ == "__main__":
    app = TimeTrackerApp()
    app.run()
