import csv
from datetime import datetime

class DataManager:
    def __init__(self):
        self.filename = f"time_tracking_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"
        
    def save_all_timers(self, timers):
        with open(self.filename, 'w', newline='') as file:
            writer = csv.writer(file)
            writer.writerow(['Task Name', 'Total Time (hh:mm:ss)'])
            
            for timer in timers:
                time = timer.get_current_time()
                hours = int(time.total_seconds() // 3600)
                minutes = int((time.total_seconds() % 3600) // 60)
                seconds = int(time.total_seconds() % 60)
                writer.writerow([
                    timer.name,
                    f"{hours:02d}:{minutes:02d}:{seconds:02d}"
                ])
