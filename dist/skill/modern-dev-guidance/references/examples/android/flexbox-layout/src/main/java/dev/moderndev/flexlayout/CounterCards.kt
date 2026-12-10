package dev.moderndev.flexlayout

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlexBox
import androidx.compose.foundation.layout.FlexWrap
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp

@Composable
internal fun CounterCards(presses: Int, events: Int, lineCap: Int? = null) {
    FlexBox(modifier = Modifier.fillMaxWidth(), config = {
        wrap(FlexWrap.Wrap)
        if (lineCap != null) maxItemsInEachLine(lineCap)
        gap(8.dp)
    }) {
        Counter("Presses", presses, "presses")
        Counter("BLE events", events, "events")
    }
}

@Composable
private fun Counter(label: String, value: Int, id: String) {
    Column(Modifier.width(132.dp).testTag(id).padding(12.dp)) {
        BasicText(label)
        BasicText(value.toString())
    }
}
