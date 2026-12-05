package com.saeed.springaidemo;



import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/openAi")
public class GroqController {


    private ChatClient chatClient;

    public GroqController(OpenAiChatModel chatModel) {
        this.chatClient = ChatClient.create(chatModel);
    }

    @PostMapping()
    public ResponseEntity<String> getAnswer(@RequestBody String message){

        String response = chatClient.prompt(message)
                .call()
                .content();

        return ResponseEntity.ok(response);
    }

}
