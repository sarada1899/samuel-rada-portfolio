import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ShellComponent } from './components/layout/shell/shell.component';
import { SidebarComponent } from './components/layout/sidebar/sidebar.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { EducationComponent } from './pages/education/education.component';
import { ContactComponent } from './pages/contact/contact.component';
import { SectionTitleComponent } from './components/ui/section-title/section-title.component';
import { ChipComponent } from './components/ui/chip/chip.component';
import { ProjectCardComponent } from './components/ui/project-card/project-card.component';
import { VideoModalComponent } from './components/shared/video-modal/video-modal.component';


@NgModule({
  declarations: [
    AppComponent,
    ShellComponent,
    SidebarComponent,
    HomeComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    SectionTitleComponent,
    ChipComponent,
    ProjectCardComponent,
    VideoModalComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
