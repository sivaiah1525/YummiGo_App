import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'YummiGo';


constructor(
  private authService: AuthService,
  public router:Router
){
    
  }

    ngOnInit(): void {
  }


  navigatepage(type:string){
    this.router.navigate([type]);
  }

  getuserdata(){
    this.authService.getuserdetails().subscribe((result)=>{
      if(result){
        console.log(result)
      }
    })
  }
}
