import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { CreateUserComponent } from '../../components/create-user/create-user.component';
import { CreateProductComponent } from '../../components/create-product/create-product.component';
import { CreateSiteComponent } from '../../components/create-site/create-site.component';
import { CreateContactComponent } from '../../components/create-contact/create-contact.component';

@Component({
  selector: 'app-resource',
  templateUrl: './resource.component.html',
  styleUrls: ['./resource.component.css']
})
export class ResourceComponent {

  users: any[] = [];
  contacts: any[] = [];
  sites: any[] = [];
  products: any[] = [];
  selectedType: string = 'user';
  types: string[] = ['user', 'contact', 'site', 'product'];
  type: string = 'user';
  constructor(
    private authService: AuthService,
    public dialog: MatDialog
  ) {

  }

  ngOnInit(): void {
    this.getuserdata()
  }

  getdata(type: any) {
    this.selectedType = type;
    switch (type) {
      case 'user':
        this.getuserdata();
        break;
      case 'contact':
        this.getContactdata();
        break;
      case 'site':
        this.getSitedata();
        break;
      case 'product':
        this.getproductdata();
        break;
      default:
        console.error('Unknown type:', type);
    }
  }

  Createoption(){
      switch (this.selectedType) {
      case 'user':
        this.createUserdialog();
        break;
      case 'contact':
        this.createcontactdialog();
        break;
      case 'site':
        this.createsitedialog();
        break;
      case 'product':
        this.createProductdialog();
        break;
      default:
        console.error('Unknown type:', this.selectedType);
    }
  }


  createUserdialog(){
    this.dialog.open(CreateUserComponent,{
      width: '500px',
      height: '400px',
      data: { type: this.selectedType }
    }).afterClosed().subscribe(result => {
      if (result) {
        this.getuserdata();
      }
    })
  }
  createProductdialog(){
    this.dialog.open(CreateProductComponent,{
      width: '500px',
      height: '400px',
      data: { type: this.selectedType }
    }).afterClosed().subscribe(result => {
      if (result) {
        this.getproductdata();
      }
    })
  }
    createsitedialog(){
    this.dialog.open(CreateSiteComponent,{
      width: '500px',
      height: '400px',
      data: { type: this.selectedType }
    }).afterClosed().subscribe(result => {
      if (result) {
        this.getSitedata();
      }
    })
  }
    createcontactdialog(){
    this.dialog.open(CreateContactComponent,{
      width: '500px',
      height: '400px',
      data: { type: this.selectedType }
    }).afterClosed().subscribe(result => {
      if (result) {
        this.getContactdata();
      }
    })
  }
  getuserdata() {
    this.authService.getuserdetails().subscribe((result:any) => {
      if (result) {
        this.users = result;

      }
    })
  }
  getContactdata() {
    this.authService.getContactdata().subscribe((result:any) => {
      if (result) {
        this.contacts = result;
      }
    })
  }
  getSitedata() {
    this.authService.getSitedata().subscribe((result:any) => {
      if (result) {
        this.sites = result;

      }
    })
  }
  getproductdata() {
    this.authService.getproductdata().subscribe((result:any) => {
      if (result) {
        this.products = result;

      }
    })
  }
}