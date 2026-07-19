// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract ArcToken is ERC20 {

    constructor() ERC20("Arc Token", "ARC") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

}