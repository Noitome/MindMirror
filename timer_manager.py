from datetime import datetime, timedelta
import time
import threading

class Timer:
    def __init__(self, name=""):
        self.name = name
        self.total_time = timedelta()
        self.start_time = None
        self.is_running = False
        self.thread = None
        self.update_callback = None
        
    def start(self):
        if not self.is_running:
            self.is_running = True
            self.start_time = datetime.now()
            self.thread = threading.Thread(target=self._run)
            self.thread.daemon = True
            self.thread.start()
            
    def stop(self):
        if self.is_running:
            self.is_running = False
            if self.start_time:
                self.total_time += datetime.now() - self.start_time
                
    def reset(self):
        self.stop()
        self.total_time = timedelta()
        if self.update_callback:
            self.update_callback()
            
    def _run(self):
        while self.is_running:
            if self.update_callback:
                self.update_callback()
            time.sleep(0.1)
            
    def get_current_time(self):
        if not self.is_running:
            return self.total_time
        return self.total_time + (datetime.now() - self.start_time)
        
    def set_update_callback(self, callback):
        self.update_callback = callback

class TimerManager:
    def __init__(self):
        self.timers = []
        
    def create_timer(self, name=""):
        timer = Timer(name)
        self.timers.append(timer)
        return timer
        
    def get_all_timers(self):
        return self.timers
