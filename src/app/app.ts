import { Component } from '@angular/core';
import { ProfileCardComponent } from './profile-card/profile-card';
import { SocialLinksComponent } from './social-links/social-links';
import { BioTextComponent } from './bio-text/bio-text';

@Component({
  selector: 'app-root',
  imports: [ProfileCardComponent, SocialLinksComponent, BioTextComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  wallpaperExists = true;

  onWallpaperError() {
    this.wallpaperExists = false;
  }
}
