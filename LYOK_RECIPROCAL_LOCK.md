# Beta 3.0.1: reciprocal turnout lock at Лёк

In the reproduced westbound freight shift, two stopped AI trains occupied opposite throat envelopes with their tails. Each blocked the other from departing despite their bodies occupying different siding roads. The long freight behind them received a legitimate red and stopped clear. Beta 2.0.8 and Beta 3.0 both reproduced the same queue and signal.

The correction only allows a short clearing movement on verified free track before the other turnout's protection zone. Existing signal and player movement rules are unchanged. If a third train or the player occupies the swept road, or there is not enough room to release the tail without entering the locked throat, the protection still holds.

The regression is a simulated game scenario, not a railway operating procedure. It covers the reproduced combination, not every possible random shift.

Verification: previously stalled shift 581676023 and standard shift 282229748 reached the depot on the full freight route with 32 tank wagons. The existing route-wide signal tests and contact fence tests still pass. The deterministic fixture asserts no protected-zone entry and rejects occupied or otherwise conflicting alternatives.
