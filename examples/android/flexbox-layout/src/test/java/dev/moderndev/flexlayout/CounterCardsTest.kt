package dev.moderndev.flexlayout

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.junit4.v2.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.unit.dp
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [37], qualifiers = "w420dp-h800dp")
class CounterCardsTest {
    @get:Rule val compose = createComposeRule()

    @Test fun wrapsAndReflowsWithTheSameCounterValues() {
        val width = mutableIntStateOf(200)
        compose.setContent {
            Box(Modifier.width(width.intValue.dp)) { CounterCards(3, 7) }
        }
        val presses = compose.onNodeWithTag("presses")
        val events = compose.onNodeWithTag("events")
        val narrowPresses = presses.getUnclippedBoundsInRoot()
        val narrowEvents = events.getUnclippedBoundsInRoot()
        assertEquals(narrowPresses.left, narrowEvents.left)
        assertTrue(narrowEvents.top >= narrowPresses.bottom)
        assertValues()

        compose.runOnIdle { width.intValue = 340 }
        val widePresses = presses.getUnclippedBoundsInRoot()
        val wideEvents = events.getUnclippedBoundsInRoot()
        assertEquals(widePresses.top, wideEvents.top)
        assertTrue(wideEvents.left >= widePresses.right)
        assertValues()
    }

    @Test fun lineCapWrapsCountersEvenWhenTheyFit() {
        val width = mutableIntStateOf(340)
        val lineCap = mutableStateOf<Int?>(null)
        compose.setContent {
            Box(Modifier.width(width.intValue.dp)) { CounterCards(3, 7, lineCap.value) }
        }
        val presses = compose.onNodeWithTag("presses")
        val events = compose.onNodeWithTag("events")
        val first = presses.getUnclippedBoundsInRoot()
        val second = events.getUnclippedBoundsInRoot()
        assertEquals(first.top, second.top)
        assertTrue(second.left >= first.right)
        assertValues()

        compose.runOnIdle { lineCap.value = 1 }
        val cappedFirst = presses.getUnclippedBoundsInRoot()
        val cappedSecond = events.getUnclippedBoundsInRoot()
        assertEquals(cappedFirst.left, cappedSecond.left)
        assertTrue("An item cap of one must move the second card to the next line",
            cappedSecond.top >= cappedFirst.bottom)
        assertValues()

        compose.runOnIdle { width.intValue = 200 }
        val narrowFirst = presses.getUnclippedBoundsInRoot()
        val narrowSecond = events.getUnclippedBoundsInRoot()
        assertEquals(narrowFirst.left, narrowSecond.left)
        assertTrue(narrowSecond.top >= narrowFirst.bottom)
        assertValues()
    }

    private fun assertValues() {
        compose.onNodeWithText("Presses").assertIsDisplayed()
        compose.onNodeWithText("BLE events").assertIsDisplayed()
        compose.onNodeWithText("3").assertIsDisplayed()
        compose.onNodeWithText("7").assertIsDisplayed()
    }
}
