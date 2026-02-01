import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {

  openedProject: 'trading' | 'inventory' | 'videogame' | null = null;

  toggleVideo(project: 'trading' | 'inventory' | 'videogame') {
    this.openedProject =
      this.openedProject === project ? null : project;
  }
}
