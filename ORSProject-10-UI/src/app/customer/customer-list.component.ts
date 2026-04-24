import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
})
export class CustomerListComponent extends BaseListCtl{

  
 constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
      super(locator.endpoints.CUSTOMER, locator, route);
    }
}