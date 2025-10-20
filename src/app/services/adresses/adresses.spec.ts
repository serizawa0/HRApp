import { TestBed } from '@angular/core/testing';

import { Adresses } from './adresses';

describe('Adresses', () => {
  let service: Adresses;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Adresses);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
