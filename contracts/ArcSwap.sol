// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./LPToken.sol";

contract ArcSwap {

    address public immutable owner;
    IERC20 public immutable token; 
    LPToken public lpToken;

    uint256 public tokenReserve;
uint256 public ethReserve;
event LiquidityAdded(
    address indexed provider,
    uint256 tokenAmount,
    uint256 ethAmount
);

event LiquidityRemoved(
    address indexed provider,
    uint256 tokenAmount,
    uint256 ethAmount,
    uint256 lpBurned
);

event TokensSwapped(
    address indexed user,
    uint256 ethIn,
    uint256 tokensOut
);

event EthSwapped(
    address indexed user,
    uint256 tokensIn,
    uint256 ethOut
);

event Withdrawn(
    address indexed owner,
    uint256 amount
);

    constructor(address _token, address _lpToken) {
    owner = msg.sender;
    token = IERC20(_token);
    lpToken = LPToken(_lpToken);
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
        function withdraw(uint256 amount) public {
    require(msg.sender == owner, "Only owner can withdraw");
    require(amount > 0, "Amount must be greater than 0");

    bool success = token.transfer(msg.sender, amount);

    require(success, "Transfer failed");

    }
function addLiquidity(uint256 tokenAmount) public payable {
    require(tokenAmount > 0, "Token amount must be greater than 0");
    require(msg.value > 0, "ETH amount must be greater than 0");

    bool success = token.transferFrom(
        msg.sender,
        address(this),
        tokenAmount
    );

    require(success, "Token transfer failed");
    tokenReserve += tokenAmount;
ethReserve += msg.value;

// Mint LP tokens equal to the ETH deposited (temporary logic)
uint256 lpToMint;

if (lpToken.totalSupply() == 0) {
    lpToMint = msg.value;
} else {
    lpToMint =
        (msg.value * lpToken.totalSupply()) /
        (ethReserve - msg.value);
}

lpToken.mint(msg.sender, lpToMint);

emit LiquidityAdded(
    msg.sender,
    tokenAmount,
    msg.value
);
}

function getAmountOut(
    uint256 amountIn,
    uint256 reserveIn,
    uint256 reserveOut
) public pure returns (uint256) {
    require(amountIn > 0, "Amount must be greater than 0");
    require(reserveIn > 0 && reserveOut > 0, "Invalid reserves");

    uint256 amountInWithFee = amountIn * 997;
uint256 numerator = amountInWithFee * reserveOut;
uint256 denominator = (reserveIn * 1000) + amountInWithFee;

return numerator / denominator;
}
function quoteEthToToken(
    uint256 ethAmount
) public view returns (uint256) {
    return getAmountOut(
        ethAmount,
        ethReserve,
        tokenReserve
    );
}

function quoteTokenToEth(
    uint256 tokenAmount
) public view returns (uint256) {
    return getAmountOut(
        tokenAmount,
        tokenReserve,
        ethReserve
    );
}
function swapEthForTokens(uint256 minTokensOut) public payable {
    require(msg.value > 0, "Send ETH to swap");

    uint256 tokensToSend = getAmountOut(
    msg.value,
    ethReserve,
    tokenReserve
);

    require(
        token.balanceOf(address(this)) >= tokensToSend,
        "Not enough tokens in pool"
    );
    require(
    tokensToSend >= minTokensOut,
    "Slippage exceeded"
);

    bool success = token.transfer(msg.sender, tokensToSend);
    require(success, "Token transfer failed");

    ethReserve += msg.value;
    tokenReserve -= tokensToSend;
    emit TokensSwapped(
    msg.sender,
    msg.value,
    tokensToSend
);
}
function swapTokensForEth(
    uint256 tokenAmount,
    uint256 minEthOut
) public {
    require(tokenAmount > 0, "Token amount must be greater than 0");

    uint256 ethToSend = getAmountOut(
    tokenAmount,
    tokenReserve,
    ethReserve
);

    require(address(this).balance >= ethToSend, "Not enough ETH in pool");
    require(
    ethToSend >= minEthOut,
    "Slippage exceeded"
);

    bool success = token.transferFrom(
        msg.sender,
        address(this),
        tokenAmount
    );

    require(success, "Token transfer failed");

    payable(msg.sender).transfer(ethToSend);

    tokenReserve += tokenAmount;
    ethReserve -= ethToSend;
    emit EthSwapped(
    msg.sender,
    tokenAmount,
    ethToSend
);
}
function removeLiquidity(uint256 lpAmount) public {
    require(lpAmount > 0, "Invalid LP amount");

    uint256 totalSupply = lpToken.totalSupply();

    uint256 ethAmount = (lpAmount * ethReserve) / totalSupply;
    uint256 tokenAmount = (lpAmount * tokenReserve) / totalSupply;

    lpToken.burn(msg.sender, lpAmount);

    ethReserve -= ethAmount;
    tokenReserve -= tokenAmount;

    bool success = token.transfer(msg.sender, tokenAmount);
    require(success, "Token transfer failed");

    payable(msg.sender).transfer(ethAmount);
    emit LiquidityRemoved(
    msg.sender,
    tokenAmount,
    ethAmount,
    lpAmount
);
}
}