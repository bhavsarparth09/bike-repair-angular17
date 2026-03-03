import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
    providedIn: 'root'   // 👈 available everywhere (no imports needed)
})
export class ToastService {

    constructor(private toastr: ToastrService) { }

    success(msg: string) {
        this.toastr.success(msg, '', {
            positionClass: 'toast-top-left',
            timeOut: 3000,
            closeButton: true,
            progressBar: true
        });
    }

    error(msg: string) {
        this.toastr.error(msg, '', {
            positionClass: 'toast-top-left',
            timeOut: 4000,
            closeButton: true,
            progressBar: true
        });
    }

    info(msg: string) {
        this.toastr.info(msg, '', {
            positionClass: 'toast-top-left',
            timeOut: 2000,
            closeButton: true
        });
    }
}