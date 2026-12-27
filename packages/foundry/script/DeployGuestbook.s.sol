// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./DeployHelpers.s.sol";
import "../contracts/Guestbook.sol";

contract DeployGuestbook is ScaffoldETHDeploy {
    function run() external ScaffoldEthDeployerRunner {
        new Guestbook();
    }
}
