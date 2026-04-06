export declare const GYROBOARD_ABI: readonly [{
    readonly inputs: readonly [{
        readonly name: "usdMToken";
        readonly type: "address";
    }, {
        readonly name: "creatorAddress";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [];
    readonly name: "AlreadyPlayed";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidEntryFee";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidSpin";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "NoWinners";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ReentrancyGuardReentrantCall";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "RoomAlreadyExists";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "RoomDoesNotExist";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "RoundFull";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly name: "token";
        readonly type: "address";
    }];
    readonly name: "SafeERC20FailedOperation";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly name: "recipient";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly name: "amount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "roomId";
        readonly type: "uint256";
    }];
    readonly name: "Payout";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly name: "player";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "round";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "spin";
        readonly type: "uint256";
    }];
    readonly name: "Played";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "entryFee";
        readonly type: "uint256";
    }];
    readonly name: "RoomCreated";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "round";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "highestSpin";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly name: "winnerCount";
        readonly type: "uint256";
    }];
    readonly name: "RoundCompleted";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "CREATOR_SHARE";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_ENTRY_FEE";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_PLAYERS";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_SPIN";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MIN_ENTRY_FEE";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MIN_SPIN";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "WINNER_SHARE";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly name: "entryFee";
        readonly type: "uint256";
    }];
    readonly name: "createRoom";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "creator";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "getRoomIds";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256[]";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly name: "round";
        readonly type: "uint256";
    }];
    readonly name: "getRoundPlayers";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly name: "player";
            readonly type: "address";
        }, {
            readonly name: "spin";
            readonly type: "uint256";
        }];
        readonly name: "players";
        readonly type: "tuple[]";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }, {
        readonly name: "";
        readonly type: "uint256";
    }, {
        readonly name: "";
        readonly type: "address";
    }];
    readonly name: "hasPlayed";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "mentoDollar";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "roomId";
        readonly type: "uint256";
    }, {
        readonly name: "spin";
        readonly type: "uint256";
    }];
    readonly name: "play";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }, {
        readonly name: "";
        readonly type: "uint256";
    }, {
        readonly name: "";
        readonly type: "address";
    }];
    readonly name: "playerSpins";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly name: "rooms";
    readonly outputs: readonly [{
        readonly name: "entryFee";
        readonly type: "uint256";
    }, {
        readonly name: "currentRound";
        readonly type: "uint256";
    }, {
        readonly name: "playerCount";
        readonly type: "uint256";
    }, {
        readonly name: "totalPot";
        readonly type: "uint256";
    }, {
        readonly name: "highestSpin";
        readonly type: "uint256";
    }, {
        readonly name: "exists";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const ERC20_ABI: readonly [{
    readonly inputs: readonly [{
        readonly name: "spender";
        readonly type: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "approve";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly name: "spender";
        readonly type: "address";
    }];
    readonly name: "allowance";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
    }];
    readonly name: "balanceOf";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly name: "to";
        readonly type: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "transfer";
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}];
//# sourceMappingURL=abi.d.ts.map