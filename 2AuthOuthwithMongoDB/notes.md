stpe1-> *CREATE user ACCOUNT*
        {mongoose}
        {schema}
        {model}
        {usercerate} -> {password} -> {hash}
        {jwt token} -> send {cookie}

*then*
        login -> token _> secrypt -> email
         