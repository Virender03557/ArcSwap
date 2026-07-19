// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract ArcSwap {

    address public owner;
    IERC20 public token;

    constructor(address _token) {
        owner = msg.sender;
        token = IERC20(_token);
    }

    function getOwner() public view returns (address) {
        return owner;
    }

    function deposit(uint256 amount) public {
        require(amount > 0, "Amount must be greater than 0");

        bool success = token.transferFrom(msg.sender, address(this), amount);

        require(success, "Transfer failed");
    }

    function getTokenBalance() public view returns (uint256) {
        return token.balanceOf(address(this));
    }
}