package com.saeed.springaidemo;



import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.google.genai.GoogleGenAiChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gemini")
public class GeminiController {

    private ChatClient chatClient;



    public GeminiController(GoogleGenAiChatModel chatModel) {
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
