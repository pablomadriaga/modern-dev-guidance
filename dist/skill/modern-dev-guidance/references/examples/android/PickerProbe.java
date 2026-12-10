import android.content.Intent;
import android.os.Build;
import android.provider.ContactsContract.CommonDataKinds.Email;
import android.provider.ContactsContract.CommonDataKinds.Phone;
import android.provider.ContactsPickerSessionContract;

import java.util.ArrayList;
import java.util.List;

final class PickerProbe {
    static Intent intent() {
        if (Build.VERSION.SDK_INT < 37) {
            return LegacyPickerProbe.intent();
        }
        var fields = new ArrayList<>(List.of(Phone.CONTENT_ITEM_TYPE, Email.CONTENT_ITEM_TYPE));
        return new Intent(ContactsPickerSessionContract.ACTION_PICK_CONTACTS)
            .putStringArrayListExtra(
                ContactsPickerSessionContract.EXTRA_PICK_CONTACTS_REQUESTED_DATA_FIELDS, fields);
    }
}
