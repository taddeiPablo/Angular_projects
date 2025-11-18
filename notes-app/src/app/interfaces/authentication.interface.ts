import { FormControl } from "@angular/forms";

export interface AuthSupabase{
  email: FormControl<null | string>;
  password: FormControl<null | string>;
}
