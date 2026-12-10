import android.content.Intent;
import android.provider.ContactsContract.CommonDataKinds.Phone;

final class LegacyPickerProbe {
    static Intent intent() {
        return new Intent(Intent.ACTION_PICK).setType(Phone.CONTENT_TYPE);
    }
}
