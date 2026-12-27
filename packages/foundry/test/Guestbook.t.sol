// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../contracts/Guestbook.sol";

contract GuestbookTest is Test {
    Guestbook public guestbook;

    function setUp() public {
        guestbook = new Guestbook();
    }

    function testSignIncrements() public {
        guestbook.sign("hello from base");
        require(guestbook.entries() == 1, "entries should be 1");
        require(
            keccak256(bytes(guestbook.lastNote(address(this)))) == keccak256(bytes("hello from base")),
            "last note mismatch"
        );
    }

    function testInitialState() public view {
        (string memory title, uint256 entries) = guestbook.read();
        require(keccak256(bytes(title)) == keccak256(bytes("guestbook")), "bad title");
        require(entries == 0, "entries should start at 0");
    }
}
