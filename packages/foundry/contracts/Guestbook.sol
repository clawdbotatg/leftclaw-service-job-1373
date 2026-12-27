// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Guestbook
/// @notice A tiny Base dApp: leave a short note and the counter tracks entries.
contract Guestbook {
    string public title = "guestbook";
    uint256 public entries;
    mapping(address => string) public lastNote;

    event Entry(address indexed author, uint256 count, string note);

    function sign(string calldata note) external {
        entries += 1;
        lastNote[msg.sender] = note;
        emit Entry(msg.sender, entries, note);
    }

    function read() external view returns (string memory, uint256) {
        return (title, entries);
    }
}
